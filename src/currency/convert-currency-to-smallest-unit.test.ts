import { describe, expect, it } from "vitest";
import { convertCurrencyToMainUnit, convertCurrencyToSmallestUnit } from "./index.js";

describe("convertCurrencyToSmallestUnit", () => {
  it("converts main units to minor units with the default two digits", () => {
    expect(convertCurrencyToSmallestUnit(12.5)).toBe(1250);
    expect(convertCurrencyToSmallestUnit(1)).toBe(100);
  });

  it("uses the currency's own fraction digits when given", () => {
    expect(convertCurrencyToSmallestUnit(12.5, "JPY")).toBe(13);
    expect(convertCurrencyToSmallestUnit(1.2345, "KWD")).toBe(1235);
  });

  it("rounds to a whole minor unit", () => {
    expect(convertCurrencyToSmallestUnit(0.005)).toBe(1);
    expect(convertCurrencyToSmallestUnit(0.004)).toBe(0);
  });

  it("handles zero", () => {
    expect(convertCurrencyToSmallestUnit(0)).toBe(0);
  });

  it("round-trips with convertCurrencyToMainUnit", () => {
    expect(convertCurrencyToMainUnit(convertCurrencyToSmallestUnit(12.5))).toBe(12.5);
  });
});

describe("convertCurrencyToSmallestUnit with ISO 4217 minor units", () => {
  // Intl's display digits are 0 for these, which made the result 100× too small.
  it("multiplies by the ISO minor unit, not Intl's display digits", () => {
    expect(convertCurrencyToSmallestUnit(1000, "HUF")).toBe(100_000);
    expect(convertCurrencyToSmallestUnit(1000, "IDR")).toBe(100_000);
    expect(convertCurrencyToSmallestUnit(1000, "IQD")).toBe(1_000_000);
    expect(convertCurrencyToSmallestUnit(1000, "huf")).toBe(100_000);
    expect(convertCurrencyToSmallestUnit(1000, "USD")).toBe(100_000);
    expect(convertCurrencyToSmallestUnit(1000, "JPY")).toBe(1000);
    expect(convertCurrencyToSmallestUnit(1, "KWD")).toBe(1000);
    expect(convertCurrencyToSmallestUnit(1, "NOPE")).toBe(100);
  });

  // 1.005 * 100 is 100.49999999999999 in floating point.
  it("rounds half away from zero on the decimal value", () => {
    expect(convertCurrencyToSmallestUnit(1.005)).toBe(101);
    expect(convertCurrencyToSmallestUnit(4.305)).toBe(431);
    expect(convertCurrencyToSmallestUnit(-0.005)).toBe(-1);
    expect(convertCurrencyToSmallestUnit(-0.004)).toBe(0);
  });
});
