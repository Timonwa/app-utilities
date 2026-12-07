import { describe, expect, it } from "vitest";
import { isNumberEven } from "./index.js";

describe("isNumberEven", () => {
  it("returns true for even integers, including zero and negatives", () => {
    expect(isNumberEven(4)).toBe(true);
    expect(isNumberEven(0)).toBe(true);
    expect(isNumberEven(-2)).toBe(true);
  });

  it("returns false for odd integers and fractions", () => {
    expect(isNumberEven(3)).toBe(false);
    expect(isNumberEven(2.5)).toBe(false);
  });
});

describe("isNumberEven edges", () => {
  // null % 2 is 0, so a missing value used to read as even.
  it("returns false for NaN, infinities and missing values", () => {
    expect(isNumberEven(null)).toBe(false);
    expect(isNumberEven(undefined)).toBe(false);
    expect(isNumberEven(Number.NaN)).toBe(false);
    expect(isNumberEven(Number.POSITIVE_INFINITY)).toBe(false);
    expect(isNumberEven(Number.NEGATIVE_INFINITY)).toBe(false);
    expect(isNumberEven(-2.5)).toBe(false);
  });

  it("handles negative zero and large integers", () => {
    expect(isNumberEven(-0)).toBe(true);
    expect(isNumberEven(2 ** 60)).toBe(true);
    expect(isNumberEven(Number.MAX_SAFE_INTEGER)).toBe(false);
  });
});
