import { describe, expect, it } from "vitest";
import { roundNumberToDecimal } from "./index.js";

describe("roundNumberToDecimal", () => {
  it("rounds to the requested decimal places and returns a number", () => {
    expect(roundNumberToDecimal(123.456, 2)).toBe(123.46);
    expect(roundNumberToDecimal(123.454, 2)).toBe(123.45);
  });

  it("supports zero decimals", () => {
    expect(roundNumberToDecimal(2.5, 0)).toBe(3);
  });

  it("does not add trailing digits to already-short numbers", () => {
    expect(roundNumberToDecimal(5, 2)).toBe(5);
  });

  it("handles negatives", () => {
    expect(roundNumberToDecimal(-1.234, 1)).toBe(-1.2);
  });

  // Math.round(x * 100) / 100 gives 1, 2.67 and 4.3: the product lands just below .5.
  it("rounds the decimal the number prints as, not its binary approximation", () => {
    expect(roundNumberToDecimal(1.005, 2)).toBe(1.01);
    expect(roundNumberToDecimal(2.675, 2)).toBe(2.68);
    expect(roundNumberToDecimal(4.305, 2)).toBe(4.31);
  });

  it("rounds half away from zero", () => {
    expect(roundNumberToDecimal(0.125, 2)).toBe(0.13);
    expect(roundNumberToDecimal(-0.125, 2)).toBe(-0.13);
    expect(roundNumberToDecimal(-2.5, 0)).toBe(-3);
  });

  it("returns 0, not -0, for zero", () => {
    expect(roundNumberToDecimal(0, 2)).toBe(0);
    expect(roundNumberToDecimal(-0, 2)).toBe(0);
  });

  it("handles exponent notation, huge precision and negative places", () => {
    expect(roundNumberToDecimal(1e21, 2)).toBe(1e21);
    expect(roundNumberToDecimal(1.5e-7, 7)).toBe(2e-7);
    expect(roundNumberToDecimal(1e-7, 2)).toBe(0);
    expect(roundNumberToDecimal(1.005, 400)).toBe(1.005);
    expect(roundNumberToDecimal(1250, -2)).toBe(1300);
  });

  it("passes non-finite values through", () => {
    expect(roundNumberToDecimal(Number.NaN, 2)).toBeNaN();
    expect(roundNumberToDecimal(Number.NEGATIVE_INFINITY, 2)).toBe(
      Number.NEGATIVE_INFINITY,
    );
  });

  // A huge negative count wrote the exponent as "1e+21" inside the string and gave back
  // the value unrounded; a NaN count did the same.
  it("handles huge place counts and refuses non-finite ones", () => {
    expect(roundNumberToDecimal(1.5, 1e21)).toBe(1.5);
    expect(roundNumberToDecimal(Number.MIN_VALUE, 5000)).toBe(Number.MIN_VALUE);
    expect(roundNumberToDecimal(1e300, -1e21)).toBe(0);
    expect(roundNumberToDecimal(-1e300, -5000)).toBe(0);
    expect(roundNumberToDecimal(1.5, Number.NaN)).toBeNaN();
    expect(roundNumberToDecimal(1.5, Number.POSITIVE_INFINITY)).toBeNaN();
  });

  it("truncates a fractional place count", () => {
    expect(roundNumberToDecimal(1.256, 1.9)).toBe(1.3);
  });
});

describe("roundNumberToDecimal non-numbers", () => {
  // null came back as null, typed as a number.
  it("returns NaN for a missing value or places", () => {
    expect(roundNumberToDecimal(null, 2)).toBeNaN();
    expect(roundNumberToDecimal(undefined, 2)).toBeNaN();
    expect(roundNumberToDecimal("1.5" as unknown as number, 2)).toBeNaN();
    expect(roundNumberToDecimal(1.5, null)).toBeNaN();
  });
});
