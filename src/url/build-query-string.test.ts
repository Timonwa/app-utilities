import { describe, expect, it } from "vitest";
import { buildQueryString } from "./index.js";

describe("buildQueryString", () => {
  it("skips undefined and null, repeats arrays, stringifies the rest", () => {
    expect(
      buildQueryString({
        q: "tea cups",
        page: 2,
        tag: ["a", "b"],
        sort: undefined,
        x: null,
      }),
    ).toBe("q=tea+cups&page=2&tag=a&tag=b");
    expect(buildQueryString({ on: true, off: false, n: 0, big: 10n })).toBe(
      "on=true&off=false&n=0&big=10",
    );
  });

  it("writes dates as ISO and skips invalid ones", () => {
    expect(
      buildQueryString({ from: new Date("2026-01-15T00:00:00Z"), bad: new Date("") }),
    ).toBe("from=2026-01-15T00%3A00%3A00.000Z");
  });

  it("skips NaN and infinite numbers, alone or in arrays", () => {
    expect(
      buildQueryString({
        a: Number.NaN,
        b: Number.POSITIVE_INFINITY,
        c: Number.NEGATIVE_INFINITY,
        page: [1, Number.NaN, 2],
        zero: -0,
      }),
    ).toBe("page=1&page=2&zero=0");
  });

  it("keeps empty strings unless asked to omit them", () => {
    expect(buildQueryString({ q: "", page: 1 })).toBe("q=&page=1");
    expect(buildQueryString({ q: "", page: 1 }, { omitEmptyStrings: true })).toBe(
      "page=1",
    );
  });

  it("encodes reserved characters and unicode", () => {
    expect(buildQueryString({ "a&b": "c=d", name: "Fête ₦" })).toBe(
      "a%26b=c%3Dd&name=F%C3%AAte+%E2%82%A6",
    );
  });

  it("adds the question mark only when there is a query", () => {
    expect(buildQueryString({ page: 2 }, { prefix: true })).toBe("?page=2");
    expect(buildQueryString({ page: undefined }, { prefix: true })).toBe("");
  });

  it("treats __proto__ as an ordinary key and tolerates null", () => {
    expect(buildQueryString(JSON.parse('{"__proto__":"x"}'))).toBe("__proto__=x");
    expect(buildQueryString(null)).toBe("");
  });
});

describe("buildQueryString with null options", () => {
  // Threw reading omitEmptyStrings of null.
  it("reads null options as the defaults", () => {
    expect(buildQueryString({ a: 1, b: "" }, null)).toBe("a=1&b=");
  });
});
