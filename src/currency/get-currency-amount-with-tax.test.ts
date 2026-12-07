import { describe, expect, it } from "vitest";
import { getCurrencyAmountWithTax, getRoundedCurrencyAmount } from "./index.js";

describe("getCurrencyAmountWithTax", () => {
  it("adds the tax portion to the price", () => {
    expect(getCurrencyAmountWithTax(100, 7.5)).toBe(107.5);
    expect(getCurrencyAmountWithTax(200, 10)).toBe(220);
  });

  it("returns the price unchanged at a zero rate", () => {
    expect(getCurrencyAmountWithTax(100, 0)).toBe(100);
  });

  it("handles a zero price", () => {
    expect(getCurrencyAmountWithTax(0, 7.5)).toBe(0);
  });
});

describe("getCurrencyAmountWithTax documented edges", () => {
  it("does not round, as its docblock says", () => {
    expect(getCurrencyAmountWithTax(9.99, 7.5)).toBe(10.73925);
  });

  it("applies a negative rate as given, unclamped", () => {
    expect(getCurrencyAmountWithTax(100, -10)).toBe(90);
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

describe("getCurrencyAmountWithTax exact decimals", () => {
  // 4.1 + 0.615 added as floats is 4.715000000000001 or 4.7149999… depending on the values.
  it("rounds every 7th price from 0.01 to 999.99 to the exact cent at common rates", () => {
    const wrong: string[] = [];
    for (let cents = 1; cents <= 99_999; cents += 7) {
      for (const [rate, rateHundredths] of SWEEP_RATES) {
        const actual = getRoundedCurrencyAmount(
          getCurrencyAmountWithTax(cents / 100, rate),
        );
        const expected = roundToCents(cents * 10_000 + cents * rateHundredths);
        if (actual !== expected) wrong.push(`${cents}@${rate}`);
      }
    }
    expect(wrong).toEqual([]);
  });
});
