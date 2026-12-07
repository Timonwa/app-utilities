import { describe, expect, it } from "vitest";
import { roundNumberToNearest } from "./index.js";

describe("roundNumberToNearest", () => {
  it("rounds to the nearest increment", () => {
    expect(roundNumberToNearest(23, 5)).toBe(25);
    expect(roundNumberToNearest(22, 5)).toBe(20);
    expect(roundNumberToNearest(47, 5)).toBe(45);
  });

  it("rounds half away from zero", () => {
    expect(roundNumberToNearest(22.5, 5)).toBe(25);
    expect(roundNumberToNearest(-22.5, 5)).toBe(-25);
  });

  it("supports fractional increments", () => {
    expect(roundNumberToNearest(0.7, 0.25)).toBe(0.75);
    expect(roundNumberToNearest(1.3, 0.5)).toBe(1.5);
  });

  // Math.round(0.3 / 0.1) * 0.1 is 0.30000000000000004.
  it("returns the multiple at the step's decimal places", () => {
    expect(roundNumberToNearest(0.3, 0.1)).toBe(0.3);
    expect(roundNumberToNearest(0.7, 0.1)).toBe(0.7);
    expect(roundNumberToNearest(1.234, 0.01)).toBe(1.23);
    expect(roundNumberToNearest(3e-7, 1e-7)).toBe(3e-7);
  });

  // 1.15 / 0.1 is 11.499999999999998, which Math.round took down to 1.1.
  it("rounds a midpoint on the decimal, not its binary approximation", () => {
    expect(roundNumberToNearest(1.15, 0.1)).toBe(1.2);
    expect(roundNumberToNearest(0.45, 0.3)).toBe(0.6);
  });

  it("handles zero and negatives", () => {
    expect(roundNumberToNearest(0, 5)).toBe(0);
    expect(roundNumberToNearest(-23, 5)).toBe(-25);
    expect(Object.is(roundNumberToNearest(-1, 5), 0)).toBe(true);
  });

  it("ignores the step's sign", () => {
    expect(roundNumberToNearest(23, -5)).toBe(25);
  });

  // Dividing by zero gave NaN or Infinity, and an infinite step gave 0 or NaN.
  it("returns NaN for a zero or non-finite step", () => {
    expect(roundNumberToNearest(23, 0)).toBeNaN();
    expect(roundNumberToNearest(23, Number.NaN)).toBeNaN();
    expect(roundNumberToNearest(23, Number.POSITIVE_INFINITY)).toBeNaN();
  });

  it("passes NaN and infinite values through", () => {
    expect(roundNumberToNearest(Number.NaN, 5)).toBeNaN();
    expect(roundNumberToNearest(Number.POSITIVE_INFINITY, 5)).toBe(
      Number.POSITIVE_INFINITY,
    );
  });

  it("keeps huge values that are already past the step's precision", () => {
    expect(roundNumberToNearest(1e300, 0.1)).toBe(1e300);
  });
});

describe("roundNumberToNearest non-numbers", () => {
  // null read as 0 and came back as a multiple of the step.
  it("returns NaN for a missing value or step", () => {
    expect(roundNumberToNearest(null, 5)).toBeNaN();
    expect(roundNumberToNearest(undefined, 5)).toBeNaN();
    expect(roundNumberToNearest(7, null)).toBeNaN();
  });
});
