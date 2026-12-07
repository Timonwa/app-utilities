import { describe, expect, it } from "vitest";
import { getRoundedCurrencyAmount } from "./index.js";

describe("getRoundedCurrencyAmount", () => {
  it("rounds half-up to two decimals by default", () => {
    expect(getRoundedCurrencyAmount(12.3456)).toBe(12.35);
    expect(getRoundedCurrencyAmount(12.344)).toBe(12.34);
    expect(getRoundedCurrencyAmount(12.345)).toBe(12.35);
  });

  // Math.round(x * 100) / 100 gives 1, 2.67 and 4.3: the product lands just below .5.
  it("rounds the decimal the amount prints as, not its binary approximation", () => {
    expect(getRoundedCurrencyAmount(1.005)).toBe(1.01);
    expect(getRoundedCurrencyAmount(2.675)).toBe(2.68);
    expect(getRoundedCurrencyAmount(4.305)).toBe(4.31);
  });

  it("rounds half away from zero, so negatives mirror positives", () => {
    expect(getRoundedCurrencyAmount(0.125)).toBe(0.13);
    expect(getRoundedCurrencyAmount(-0.125)).toBe(-0.13);
    expect(getRoundedCurrencyAmount(-1.005)).toBe(-1.01);
    expect(getRoundedCurrencyAmount(-12.345, 1)).toBe(-12.3);
  });

  it("honours a custom fraction-digits argument", () => {
    expect(getRoundedCurrencyAmount(12.3456, 0)).toBe(12);
    expect(getRoundedCurrencyAmount(12.3456, 3)).toBe(12.346);
  });

  it("returns 0, not -0, for zero and amounts that round to zero", () => {
    expect(getRoundedCurrencyAmount(0)).toBe(0);
    expect(getRoundedCurrencyAmount(-0)).toBe(0);
    expect(getRoundedCurrencyAmount(-0.001)).toBe(0);
  });

  it("passes non-finite and already-integral huge values through", () => {
    expect(getRoundedCurrencyAmount(Number.NaN)).toBeNaN();
    expect(getRoundedCurrencyAmount(Number.POSITIVE_INFINITY)).toBe(
      Number.POSITIVE_INFINITY,
    );
    expect(getRoundedCurrencyAmount(1e21)).toBe(1e21);
  });
});

describe("getRoundedCurrencyAmount fraction digits", () => {
  // A NaN digit count returned the amount unrounded, ready to be charged as is.
  it("returns NaN for a non-finite digit count", () => {
    expect(getRoundedCurrencyAmount(12.3456, Number.NaN)).toBeNaN();
    expect(getRoundedCurrencyAmount(12.3456, Number.POSITIVE_INFINITY)).toBeNaN();
  });
});

describe("getRoundedCurrencyAmount non-numbers", () => {
  // undefined came back as undefined, typed as a number.
  it("returns NaN for a missing amount", () => {
    expect(getRoundedCurrencyAmount(undefined)).toBeNaN();
    expect(getRoundedCurrencyAmount(null)).toBeNaN();
    expect(getRoundedCurrencyAmount("12.5" as unknown as number)).toBeNaN();
  });

  it("reads null digits as the default 2", () => {
    expect(getRoundedCurrencyAmount(12.3456, null)).toBe(12.35);
  });
});
