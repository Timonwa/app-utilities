import { describe, expect, it } from "vitest";
import { isNumberOdd } from "./index.js";

describe("isNumberOdd", () => {
  it("returns true for odd integers, including negatives", () => {
    expect(isNumberOdd(5)).toBe(true);
    expect(isNumberOdd(-3)).toBe(true);
  });

  it("returns false for even integers including zero", () => {
    expect(isNumberOdd(4)).toBe(false);
    expect(isNumberOdd(0)).toBe(false);
  });
});

describe("isNumberOdd edges", () => {
  // `num % 2 !== 0` called every non-integer odd, and NaN % 2 is NaN.
  it("returns false for fractions, NaN, infinities and missing values", () => {
    expect(isNumberOdd(2.5)).toBe(false);
    expect(isNumberOdd(-1.5)).toBe(false);
    expect(isNumberOdd(Number.NaN)).toBe(false);
    expect(isNumberOdd(Number.POSITIVE_INFINITY)).toBe(false);
    expect(isNumberOdd(Number.NEGATIVE_INFINITY)).toBe(false);
    expect(isNumberOdd(null)).toBe(false);
    expect(isNumberOdd(undefined)).toBe(false);
  });

  it("handles negative zero and the largest safe integer", () => {
    expect(isNumberOdd(-0)).toBe(false);
    expect(isNumberOdd(Number.MAX_SAFE_INTEGER)).toBe(true);
    expect(isNumberOdd(-Number.MAX_SAFE_INTEGER)).toBe(true);
  });
});
