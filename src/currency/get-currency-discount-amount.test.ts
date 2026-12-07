import { describe, expect, it } from "vitest";
import { getCurrencyDiscountAmount } from "./index.js";

describe("getCurrencyDiscountAmount", () => {
  it("returns the discount portion of the price", () => {
    expect(getCurrencyDiscountAmount(100, 20)).toBe(20);
    expect(getCurrencyDiscountAmount(80, 25)).toBe(20);
  });

  it("returns zero for a zero percentage or zero price", () => {
    expect(getCurrencyDiscountAmount(100, 0)).toBe(0);
    expect(getCurrencyDiscountAmount(0, 20)).toBe(0);
  });

  it("handles fractional percentages and 100%", () => {
    expect(getCurrencyDiscountAmount(100, 12.5)).toBe(12.5);
    expect(getCurrencyDiscountAmount(59.99, 100)).toBe(59.99);
  });
});

describe("getCurrencyDiscountAmount documented edges", () => {
  it("applies percentages outside 0–100 as given, unclamped", () => {
    expect(getCurrencyDiscountAmount(100, 150)).toBe(150);
    expect(getCurrencyDiscountAmount(100, -10)).toBe(-10);
  });

  it("does not round", () => {
    expect(getCurrencyDiscountAmount(9.99, 15)).toBeCloseTo(1.4985, 10);
  });
});

describe("getCurrencyDiscountAmount precision", () => {
  // (price / 100) * percent gave 7.000000000000001 for 7% of 100.
  it("multiplies before dividing, so whole amounts stay whole", () => {
    expect(getCurrencyDiscountAmount(100, 7)).toBe(7);
    expect(getCurrencyDiscountAmount(50, 14)).toBe(7);
    expect(getCurrencyDiscountAmount(9.99, 15)).toBe(1.4985);
  });
});
