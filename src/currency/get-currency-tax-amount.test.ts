import { describe, expect, it } from "vitest";
import { getCurrencyTaxAmount, getRoundedCurrencyAmount } from "./index.js";

describe("getCurrencyTaxAmount", () => {
  it("returns the tax portion of the price", () => {
    expect(getCurrencyTaxAmount(100, 7.5)).toBe(7.5);
    expect(getCurrencyTaxAmount(200, 10)).toBe(20);
  });

  it("returns zero for a zero rate or zero price", () => {
    expect(getCurrencyTaxAmount(100, 0)).toBe(0);
    expect(getCurrencyTaxAmount(0, 7.5)).toBe(0);
  });

  it("does not round", () => {
    expect(getCurrencyTaxAmount(9.99, 7.5)).toBeCloseTo(0.74925, 10);
  });
});

describe("getCurrencyTaxAmount documented edges", () => {
  it("applies a negative or over-100 rate as given, unclamped", () => {
    expect(getCurrencyTaxAmount(100, -10)).toBe(-10);
    expect(getCurrencyTaxAmount(100, 150)).toBe(150);
  });
});

describe("getCurrencyTaxAmount precision", () => {
  it("multiplies before dividing, so whole amounts stay whole", () => {
    expect(getCurrencyTaxAmount(100, 7)).toBe(7);
    expect(getCurrencyTaxAmount(9.99, 7.5)).toBe(0.74925);
  });
});

// Exact expectation in integers: price in cents times rate in hundredths of a per cent,
// rounded half up to whole cents (every value here is positive).
const SWEEP_RATES = [
  [5, 500],
  [7.5, 750],
  [8.25, 825],
  [15, 1500],
  [20, 2000],
] as const;

function roundToCents(numerator: number): number {
  return Math.floor((numerator + 5000) / 10_000) / 100;
}

describe("getCurrencyTaxAmount exact decimals", () => {
  // (4.1 * 15) / 100 is 0.6149999999999999, which rounded to 0.61 instead of 0.62.
  it("gives the exact decimal so rounding lands on the right cent", () => {
    expect(getCurrencyTaxAmount(4.1, 15)).toBe(0.615);
    expect(getRoundedCurrencyAmount(getCurrencyTaxAmount(4.1, 15))).toBe(0.62);
  });

  it("rounds every price from 0.01 to 999.99 to the exact cent at common rates", () => {
    const wrong: string[] = [];
    for (let cents = 1; cents <= 99_999; cents += 1) {
      for (const [rate, rateHundredths] of SWEEP_RATES) {
        const actual = getRoundedCurrencyAmount(getCurrencyTaxAmount(cents / 100, rate));
        if (actual !== roundToCents(cents * rateHundredths))
          wrong.push(`${cents}@${rate}`);
      }
    }
    expect(wrong).toEqual([]);
  });

  it("returns NaN for a missing price or rate", () => {
    expect(getCurrencyTaxAmount(null as unknown as number, 15)).toBeNaN();
    expect(getCurrencyTaxAmount(100, undefined as unknown as number)).toBeNaN();
  });
});
