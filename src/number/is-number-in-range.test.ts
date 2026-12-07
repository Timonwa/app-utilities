import { describe, expect, it } from "vitest";
import { isNumberInRange } from "./index.js";

describe("isNumberInRange", () => {
  it("returns true inside the range", () => {
    expect(isNumberInRange(5, { min: 1, max: 10 })).toBe(true);
  });

  it("is inclusive at both bounds", () => {
    expect(isNumberInRange(1, { min: 1, max: 10 })).toBe(true);
    expect(isNumberInRange(10, { min: 1, max: 10 })).toBe(true);
  });

  it("returns false outside the range", () => {
    expect(isNumberInRange(0, { min: 1, max: 10 })).toBe(false);
    expect(isNumberInRange(11, { min: 1, max: 10 })).toBe(false);
  });

  it("works with negative ranges", () => {
    expect(isNumberInRange(-5, { min: -10, max: -1 })).toBe(true);
  });

  it("leaves a side open when its bound is missing", () => {
    expect(isNumberInRange(1e9, { min: 0 })).toBe(true);
    expect(isNumberInRange(-1, { min: 0 })).toBe(false);
    expect(isNumberInRange(-1e9, { max: 0 })).toBe(true);
    expect(isNumberInRange(5, null)).toBe(true);
  });

  // `x >= 10 && x <= 1` was false for every x.
  it("swaps inverted bounds", () => {
    expect(isNumberInRange(5, { min: 10, max: 1 })).toBe(true);
    expect(isNumberInRange(11, { min: 10, max: 1 })).toBe(false);
  });

  it("returns false for NaN, null and undefined values and NaN bounds", () => {
    expect(isNumberInRange(Number.NaN, { min: 0, max: 10 })).toBe(false);
    expect(isNumberInRange(null, { min: 0, max: 10 })).toBe(false);
    expect(isNumberInRange(undefined, { min: 0, max: 10 })).toBe(false);
    expect(isNumberInRange(5, { min: Number.NaN, max: 10 })).toBe(false);
  });
});
