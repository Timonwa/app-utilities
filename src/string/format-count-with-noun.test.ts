import { afterEach, describe, expect, it, vi } from "vitest";
import { formatCountWithNoun } from "./index.js";

// Spreading Intl copies nothing (its members are non-enumerable), so copy every own property.
function stubIntlWithout(...members: string[]): void {
  const intl = Object.defineProperties({}, Object.getOwnPropertyDescriptors(Intl));
  for (const member of members) Reflect.deleteProperty(intl, member);
  vi.stubGlobal("Intl", intl);
}

const taskForms = { one: "task", other: "tasks" };

describe("formatCountWithNoun", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("picks the form the locale's rules choose", () => {
    expect(formatCountWithNoun(1, taskForms, { locale: "en-US" })).toBe("1 task");
    expect(formatCountWithNoun(0, taskForms, { locale: "en-US" })).toBe("0 tasks");
    expect(formatCountWithNoun(2, taskForms, { locale: "en-US" })).toBe("2 tasks");
    expect(formatCountWithNoun(-1, taskForms, { locale: "en-US" })).toBe("-1 task");
    expect(formatCountWithNoun(1.5, taskForms, { locale: "en-US" })).toBe("1.5 tasks");
  });

  it("localizes the number", () => {
    expect(formatCountWithNoun(1200, taskForms, { locale: "en-US" })).toBe("1,200 tasks");
    expect(formatCountWithNoun(1200, taskForms, { locale: "de-DE" })).toBe("1.200 tasks");
  });

  it("uses a language's extra categories when given", () => {
    const files = { one: "plik", few: "pliki", many: "plików", other: "pliku" };
    expect(formatCountWithNoun(1, files, { locale: "pl" })).toBe("1 plik");
    expect(formatCountWithNoun(3, files, { locale: "pl" })).toBe("3 pliki");
    expect(formatCountWithNoun(5, files, { locale: "pl" })).toBe("5 plików");
  });

  it("falls back to other for a missing form", () => {
    expect(formatCountWithNoun(3, { other: "pliki" }, { locale: "pl" })).toBe("3 pliki");
  });

  it("can return the noun alone", () => {
    expect(
      formatCountWithNoun(1, taskForms, { locale: "en-US", includeCount: false }),
    ).toBe("task");
  });

  it("degrades instead of throwing", () => {
    expect(formatCountWithNoun(2, taskForms, { locale: "not a locale!!" })).toMatch(
      /^2 tasks$/,
    );
    expect(formatCountWithNoun(2, null, { locale: "en-US" })).toBe("2");
    expect(formatCountWithNoun(2, undefined, { locale: "en-US" })).toBe("2");
  });

  // It used to print "NaN tasks" and "∞ tasks".
  it("returns an empty string for a count that is not a finite number", () => {
    expect(formatCountWithNoun(Number.NaN, taskForms, { locale: "en-US" })).toBe("");
    expect(
      formatCountWithNoun(Number.POSITIVE_INFINITY, taskForms, { locale: "en-US" }),
    ).toBe("");
    expect(formatCountWithNoun(null, taskForms, { locale: "en-US" })).toBe("");
    expect(formatCountWithNoun(undefined, taskForms, { locale: "en-US" })).toBe("");
    expect(
      formatCountWithNoun(Number.NaN, taskForms, {
        locale: "en-US",
        includeCount: false,
      }),
    ).toBe("");
  });

  // React Native's Hermes ships no Intl.PluralRules, and it threw "is not a constructor".
  it("falls back to English's rule where Intl.PluralRules is missing", () => {
    stubIntlWithout("PluralRules");
    expect(formatCountWithNoun(1, taskForms, { locale: "en-US" })).toBe("1 task");
    expect(formatCountWithNoun(-1, taskForms, { locale: "en-US" })).toBe("-1 task");
    expect(formatCountWithNoun(3, taskForms, { locale: "en-US" })).toBe("3 tasks");
    expect(formatCountWithNoun(0, taskForms, { locale: "en-US" })).toBe("0 tasks");
    expect(formatCountWithNoun(1.5, taskForms, { locale: "en-US" })).toBe("1.5 tasks");
    expect(formatCountWithNoun(1200, taskForms, { locale: "en-US" })).toBe("1,200 tasks");
  });

  it("prints the bare number where Intl.NumberFormat is missing too", () => {
    stubIntlWithout("PluralRules", "NumberFormat");
    expect(formatCountWithNoun(1200, taskForms, { locale: "en-US" })).toBe("1200 tasks");
  });

  // It always built "3 個"; Japanese puts no space between a number and its counter.
  it("puts the number where a form has a #", () => {
    expect(formatCountWithNoun(3, { other: "#個" }, { locale: "ja" })).toBe("3個");
    expect(formatCountWithNoun(1200, { other: "#件" }, { locale: "ja-JP" })).toBe(
      `${new Intl.NumberFormat("ja-JP").format(1200)}件`,
    );
    expect(
      formatCountWithNoun(
        2,
        { one: "# task left", other: "# tasks left" },
        { locale: "en-US" },
      ),
    ).toBe("2 tasks left");
    expect(formatCountWithNoun(3, { other: "#/#" }, { locale: "en-US" })).toBe("3/3");
  });

  it("drops the # when the count is left out", () => {
    expect(
      formatCountWithNoun(3, { other: "#個" }, { locale: "ja", includeCount: false }),
    ).toBe("個");
    expect(
      formatCountWithNoun(
        2,
        { other: "# tasks left" },
        { locale: "en-US", includeCount: false },
      ),
    ).toBe("tasks left");
  });

  it("formats an Arabic count in the locale's digits", () => {
    const forms = { one: "ملف", other: "ملفات" };
    const expected = `${new Intl.NumberFormat("ar-EG").format(3)} ${
      new Intl.PluralRules("ar-EG").select(3) === "one" ? "ملف" : "ملفات"
    }`;
    expect(formatCountWithNoun(3, forms, { locale: "ar-EG" })).toBe(expected);
  });

  it("reads null options as the defaults", () => {
    expect(formatCountWithNoun(1, taskForms, null)).toMatch(/^1 task$/);
  });
});
