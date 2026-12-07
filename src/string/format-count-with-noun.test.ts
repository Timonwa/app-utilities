import { describe, expect, it } from "vitest";
import { formatCountWithNoun } from "./index.js";

const taskForms = { one: "task", other: "tasks" };

describe("formatCountWithNoun", () => {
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

  it("reads null options as the defaults", () => {
    expect(formatCountWithNoun(1, taskForms, null)).toMatch(/^1 task$/);
  });
});
