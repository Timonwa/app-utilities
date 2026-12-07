import { describe, expect, it } from "vitest";
import { createSlugFromString } from "./index.js";

describe("createSlugFromString", () => {
  it("folds accents, drops apostrophes and collapses punctuation", () => {
    expect(createSlugFromString("Summer Fête: Don't Miss It!")).toBe(
      "summer-fete-dont-miss-it",
    );
    expect(createSlugFromString("It’s  --  2026")).toBe("its-2026");
  });

  it("folds letters NFKD leaves whole", () => {
    expect(createSlugFromString("Straße Øresund Łódź Æon")).toBe(
      "strasse-oresund-lodz-aeon",
    );
  });

  it("keeps digits attached to their word", () => {
    expect(createSlugFromString("v2 Rollout")).toBe("v2-rollout");
  });

  it("returns empty for text with nothing to keep", () => {
    expect(createSlugFromString("")).toBe("");
    expect(createSlugFromString("!!! ???")).toBe("");
    expect(createSlugFromString("Привет мир")).toBe("");
    expect(createSlugFromString(null as unknown as string)).toBe("");
  });

  it("cuts at a word boundary within maxLength", () => {
    expect(createSlugFromString("the quick brown fox", { maxLength: 12 })).toBe(
      "the-quick",
    );
    expect(createSlugFromString("the quick brown fox", { maxLength: 9 })).toBe(
      "the-quick",
    );
    expect(createSlugFromString("supercalifragilistic", { maxLength: 5 })).toBe("super");
    expect(createSlugFromString("short", { maxLength: 50 })).toBe("short");
  });

  it("ignores a maxLength that is not a positive integer", () => {
    expect(createSlugFromString("a b c", { maxLength: 0 })).toBe("a-b-c");
    expect(createSlugFromString("a b c", { maxLength: Number.NaN })).toBe("a-b-c");
  });

  // A quadratic regex would take minutes here, so the test timeout catches a regression.
  it("finishes on long punctuation runs", () => {
    expect(createSlugFromString(`${"-".repeat(200_000)}a${"!".repeat(200_000)}`)).toBe(
      "a",
    );
  });
});
