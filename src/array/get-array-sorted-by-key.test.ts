import { describe, expect, it, vi } from "vitest";
import { getArraySortedByKey } from "./index.js";

describe("getArraySortedByKey", () => {
  it("sorts numbers numerically, both directions", () => {
    expect(getArraySortedByKey([{ n: 30 }, { n: 20 }], "n")).toEqual([
      { n: 20 },
      { n: 30 },
    ]);
    expect(getArraySortedByKey([{ n: 20 }, { n: 30 }], "n", { order: "desc" })).toEqual([
      { n: 30 },
      { n: 20 },
    ]);
  });

  it("sorts embedded numbers naturally, not lexically", () => {
    const sorted = getArraySortedByKey(
      [{ t: "item 10" }, { t: "item 9" }, { t: "item 1" }],
      "t",
    );
    // A plain string sort puts "item 10" before "item 9".
    expect(sorted.map((x) => x.t)).toEqual(["item 1", "item 9", "item 10"]);
  });

  // Local constructors, so the month read back is the same in every time zone.
  it("sorts dates chronologically", () => {
    const sorted = getArraySortedByKey(
      [
        { d: new Date(2026, 2, 1) },
        { d: new Date(2026, 0, 1) },
        { d: new Date(2026, 1, 1) },
      ],
      "d",
    );
    expect(sorted.map((x) => x.d.getMonth())).toEqual([0, 1, 2]);
  });

  it("reads an empty or null options object as ascending", () => {
    const rows = [{ n: 20 }, { n: 30 }, { n: 10 }];
    expect(getArraySortedByKey(rows, "n", {}).map((x) => x.n)).toEqual([10, 20, 30]);
    expect(getArraySortedByKey(rows, "n", null).map((x) => x.n)).toEqual([10, 20, 30]);
  });

  // The bare order string is gone; only the options object is read.
  it("no longer takes the order as a bare string", () => {
    const rows = [{ n: 20 }, { n: 30 }];
    // @ts-expect-error -- the third argument is an options object
    expect(getArraySortedByKey(rows, "n", "desc").map((x) => x.n)).toEqual([20, 30]);
  });

  // A missing key compared as "" and sorted first; "constructor" compared the Object function's source.
  it("puts missing, null and non-primitive values last in both directions", () => {
    const rows: Array<Record<string, unknown>> = [
      { n: 2 },
      { n: null },
      {},
      { n: { nested: 1 } },
      { n: 1 },
    ];
    const ascending = getArraySortedByKey(rows, "n");
    expect(ascending.slice(0, 2)).toEqual([{ n: 1 }, { n: 2 }]);
    const descending = getArraySortedByKey(rows, "n", { order: "desc" });
    expect(descending.slice(0, 2)).toEqual([{ n: 2 }, { n: 1 }]);
    expect(getArraySortedByKey(rows, "constructor")).toEqual(rows);
  });

  it("orders numbers and bigints together", () => {
    const rows = [{ n: 3n }, { n: 2 }, { n: 1n }, { n: 2.5 }];
    expect(getArraySortedByKey(rows, "n").map((x) => x.n)).toEqual([1n, 2, 2.5, 3n]);
  });

  it("takes readonly arrays of interface-typed items", () => {
    interface Row {
      name: string;
    }
    const rows: readonly Row[] = [{ name: "b" }, { name: "a" }];
    expect(getArraySortedByKey(rows, "name", { locale: "en" })).toEqual([
      { name: "a" },
      { name: "b" },
    ]);
  });

  // Strings always sorted in the runtime's locale, so a Swedish list put "ä" beside "a".
  it("sorts strings in the locale it is given", () => {
    const words = [{ w: "ä" }, { w: "z" }, { w: "a" }];
    const swedish = getArraySortedByKey(words, "w", { locale: "sv" });
    expect(swedish.map((x) => x.w)).toEqual(["a", "z", "ä"]);
    const german = getArraySortedByKey(words, "w", { locale: "de", order: "desc" });
    expect(german.map((x) => x.w)).toEqual(["z", "ä", "a"]);
  });

  it("falls back to the runtime locale for an invalid one instead of throwing", () => {
    const sorted = getArraySortedByKey([{ t: "b" }, { t: "a" }], "t", {
      locale: "not a locale!",
    });
    expect(sorted.map((x) => x.t)).toEqual(["a", "b"]);
  });

  // The comparator returned NaN, which left the order depending on the input order.
  it("puts NaN last in both directions", () => {
    const rows = [{ n: 2 }, { n: Number.NaN }, { n: 3 }, { n: 1 }];
    expect(getArraySortedByKey(rows, "n").map((x) => x.n)).toEqual([1, 2, 3, Number.NaN]);
    expect(getArraySortedByKey(rows, "n", { order: "desc" }).map((x) => x.n)).toEqual([
      3,
      2,
      1,
      Number.NaN,
    ]);
  });

  it("puts invalid dates last in both directions", () => {
    const rows = [
      { d: new Date(2026, 1, 1) },
      { d: new Date(Number.NaN) },
      { d: new Date(2026, 2, 1) },
      { d: new Date(2026, 0, 1) },
    ];
    const ascending = getArraySortedByKey(rows, "d").map((x) => x.d.getMonth());
    expect(ascending).toEqual([0, 1, 2, Number.NaN]);
    const descending = getArraySortedByKey(rows, "d", { order: "desc" });
    expect(descending.map((x) => x.d.getMonth())).toEqual([2, 1, 0, Number.NaN]);
  });

  it("reads null and undefined as an empty list", () => {
    expect(getArraySortedByKey(null, "n")).toEqual([]);
    expect(getArraySortedByKey(undefined, "n", { order: "desc" })).toEqual([]);
  });

  // A module-level collator was built on import and kept the bundle from tree-shaking it.
  it("builds no collator on import and one per locale once sorting", async () => {
    vi.resetModules();
    const OriginalCollator = Intl.Collator;
    const collatorSpy = vi
      .spyOn(Intl, "Collator")
      .mockImplementation(function createCollator(locales, options) {
        return new OriginalCollator(locales, options);
      });
    try {
      const { getArraySortedByKey: sortFreshly } = await import("./index.js");
      expect(collatorSpy).not.toHaveBeenCalled();
      sortFreshly([{ t: "b" }, { t: "a" }], "t", { locale: "en" });
      sortFreshly([{ t: "d" }, { t: "c" }], "t", { locale: "en" });
      expect(collatorSpy).toHaveBeenCalledTimes(1);
    } finally {
      collatorSpy.mockRestore();
    }
  });
});
