import { describe, expect, it } from "vitest";
import { convertCurrencyToMinorUnit } from "./index.js";

describe("convertCurrencyToMinorUnit", () => {
  it("converts main units to minor units with the default two digits", () => {
    expect(convertCurrencyToMinorUnit(12.5)).toBe(1250);
    expect(convertCurrencyToMinorUnit(1)).toBe(100);
  });

  it("uses the currency's own fraction digits when given", () => {
    expect(convertCurrencyToMinorUnit(12.5, "JPY")).toBe(13);
    expect(convertCurrencyToMinorUnit(1.2345, "KWD")).toBe(1235);
  });

  it("rounds to a whole minor unit", () => {
    expect(convertCurrencyToMinorUnit(0.005)).toBe(1);
    expect(convertCurrencyToMinorUnit(0.004)).toBe(0);
  });

  it("handles zero", () => {
    expect(convertCurrencyToMinorUnit(0)).toBe(0);
  });

  it("assumes two digits for a missing currency", () => {
    expect(convertCurrencyToMinorUnit(12.5, null)).toBe(1250);
  });
});

describe("convertCurrencyToMinorUnit with ISO 4217 minor units", () => {
  // Intl's display digits are 0 for these, which made the result 100× too small.
  it("multiplies by the ISO minor unit, not Intl's display digits", () => {
    expect(convertCurrencyToMinorUnit(1000, "HUF")).toBe(100_000);
    expect(convertCurrencyToMinorUnit(1000, "IDR")).toBe(100_000);
    expect(convertCurrencyToMinorUnit(1000, "IQD")).toBe(1_000_000);
    expect(convertCurrencyToMinorUnit(1000, "huf")).toBe(100_000);
    expect(convertCurrencyToMinorUnit(1000, "USD")).toBe(100_000);
    expect(convertCurrencyToMinorUnit(1000, "JPY")).toBe(1000);
    expect(convertCurrencyToMinorUnit(1, "KWD")).toBe(1000);
    expect(convertCurrencyToMinorUnit(1, "NOPE")).toBe(100);
  });

  // 1.005 * 100 is 100.49999999999999 in floating point.
  it("rounds half away from zero on the decimal value", () => {
    expect(convertCurrencyToMinorUnit(1.005)).toBe(101);
    expect(convertCurrencyToMinorUnit(4.305)).toBe(431);
    expect(convertCurrencyToMinorUnit(-0.005)).toBe(-1);
    expect(convertCurrencyToMinorUnit(-0.004)).toBe(0);
  });
});

describe("convertCurrencyToMinorUnit rounding is symmetric", () => {
  it("rounds a negative half away from zero, like its positive", () => {
    expect(convertCurrencyToMinorUnit(-1.005)).toBe(-101);
    expect(convertCurrencyToMinorUnit(1.005)).toBe(101);
    expect(convertCurrencyToMinorUnit(-12.5, "JPY")).toBe(-13);
    expect(convertCurrencyToMinorUnit(-1.2345, "KWD")).toBe(-1235);
  });
});

describe("convertCurrencyToMinorUnit non-numbers", () => {
  it("returns NaN for a missing or non-number amount", () => {
    expect(convertCurrencyToMinorUnit(undefined)).toBeNaN();
    expect(convertCurrencyToMinorUnit(null, "USD")).toBeNaN();
    expect(convertCurrencyToMinorUnit("12" as unknown as number)).toBeNaN();
  });
});
