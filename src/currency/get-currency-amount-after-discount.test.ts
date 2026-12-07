import { describe, expect, it } from "vitest";
import { getCurrencyAmountAfterDiscount } from "./index.js";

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
