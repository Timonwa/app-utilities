import { describe, expect, it } from "vitest";
import { getCurrencyAmountAfterDiscount, getRoundedCurrencyAmount } from "./index.js";

describe("getCurrencyAmountAfterDiscount", () => {
  it("subtracts the discount from the price", () => {
    expect(getCurrencyAmountAfterDiscount(100, 20)).toBe(80);
    expect(getCurrencyAmountAfterDiscount(50, 7)).toBe(46.5);
  });

  it("keeps the edges of the discount range exact", () => {
    expect(getCurrencyAmountAfterDiscount(100, 0)).toBe(100);
    expect(getCurrencyAmountAfterDiscount(100, 100)).toBe(0);
  });

  it("takes fractional percentages", () => {
    expect(getCurrencyAmountAfterDiscount(200, 7.5)).toBe(185);
  });
});

describe("getCurrencyAmountAfterDiscount documented edges", () => {
  it("goes negative past 100% and above the price below 0%, unclamped", () => {
    expect(getCurrencyAmountAfterDiscount(100, 150)).toBe(-50);
    expect(getCurrencyAmountAfterDiscount(100, -10)).toBe(110);
  });

  it("does not round", () => {
    expect(getCurrencyAmountAfterDiscount(9.99, 15)).toBeCloseTo(8.4915, 10);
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

describe("getCurrencyAmountAfterDiscount exact decimals", () => {
  it("rounds every 7th price from 0.01 to 999.99 to the exact cent at common rates", () => {
    const wrong: string[] = [];
    for (let cents = 1; cents <= 99_999; cents += 7) {
      for (const [rate, rateHundredths] of SWEEP_RATES) {
        const actual = getRoundedCurrencyAmount(
          getCurrencyAmountAfterDiscount(cents / 100, rate),
        );
        const expected = roundToCents(cents * (10_000 - rateHundredths));
        if (actual !== expected) wrong.push(`${cents}@${rate}`);
      }
    }
    expect(wrong).toEqual([]);
  });
});
