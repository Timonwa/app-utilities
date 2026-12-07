import { describe, expect, it } from "vitest";
import { clampNumber } from "./index.js";

describe("clampNumber", () => {
  it("clamps into the range", () => {
    expect(clampNumber(15, { min: 0, max: 10 })).toBe(10);
    expect(clampNumber(-5, { min: 0, max: 10 })).toBe(0);
    expect(clampNumber(5, { min: 0, max: 10 })).toBe(5);
  });

  it("treats the bounds as inclusive", () => {
    expect(clampNumber(0, { min: 0, max: 10 })).toBe(0);
    expect(clampNumber(10, { min: 0, max: 10 })).toBe(10);
  });

  it("clamps within negative ranges", () => {
    expect(clampNumber(-15, { min: -10, max: -5 })).toBe(-10);
    expect(clampNumber(0, { min: -10, max: -5 })).toBe(-5);
  });

  it("leaves a side open when its bound is missing", () => {
    expect(clampNumber(-5, { min: 0 })).toBe(0);
    expect(clampNumber(500, { min: 0 })).toBe(500);
    expect(clampNumber(500, { max: 100 })).toBe(100);
    expect(clampNumber(500, { min: null, max: null })).toBe(500);
    expect(clampNumber(500, null)).toBe(500);
    expect(clampNumber(500)).toBe(500);
  });

  // Math.min(Math.max(x, 10), 0) returned the max, 0, for every input.
  it("swaps inverted bounds", () => {
    expect(clampNumber(5, { min: 10, max: 0 })).toBe(5);
    expect(clampNumber(15, { min: 10, max: 0 })).toBe(10);
    expect(clampNumber(-5, { min: 10, max: 0 })).toBe(0);
  });

  it("returns NaN when the value or a bound is NaN", () => {
    expect(clampNumber(Number.NaN, { min: 0, max: 10 })).toBeNaN();
    expect(clampNumber(5, { min: Number.NaN, max: 10 })).toBeNaN();
    expect(clampNumber(5, { min: 0, max: Number.NaN })).toBeNaN();
  });

  it("clamps infinities to finite bounds", () => {
    expect(clampNumber(Number.POSITIVE_INFINITY, { min: 0, max: 10 })).toBe(10);
    expect(clampNumber(Number.NEGATIVE_INFINITY, { min: 0, max: 10 })).toBe(0);
  });
});
