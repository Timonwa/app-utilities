import { describe, expect, it } from "vitest";
import { isNumberInteger } from "./index.js";

describe("isNumberInteger", () => {
  it("returns true for whole numbers, including zero and negatives", () => {
    expect(isNumberInteger(5)).toBe(true);
    expect(isNumberInteger(0)).toBe(true);
    expect(isNumberInteger(-12)).toBe(true);
  });

  it("returns false for fractions, NaN, and infinities", () => {
    expect(isNumberInteger(5.5)).toBe(false);
    expect(isNumberInteger(Number.NaN)).toBe(false);
    expect(isNumberInteger(Number.POSITIVE_INFINITY)).toBe(false);
  });
});

describe("isNumberInteger edges", () => {
  it("reads null and undefined as not matching, and handles NaN, -0 and infinities", () => {
    expect(isNumberInteger(null)).toBe(false);
    expect(isNumberInteger(undefined)).toBe(false);
    expect(isNumberInteger(-0)).toBe(true);
    expect(isNumberInteger(2 ** 60)).toBe(true);
  });
});
