import { describe, expect, it } from "vitest";
import { convertCurrencyFromMinorUnit } from "./index.js";

describe("convertCurrencyFromMinorUnit", () => {
  it("uses the currency's own divisor, not a hardcoded 100", () => {
    expect(convertCurrencyFromMinorUnit(1250)).toBe(12.5);
    // The bug the old MINOR_CURRENCY_UNIT_DIVISOR=100 had: yen have no minor unit.
    expect(convertCurrencyFromMinorUnit(1250, "JPY")).toBe(1250);
    expect(convertCurrencyFromMinorUnit(1250, "KWD")).toBe(1.25);
  });

  it("passes zero and negative amounts through the divisor", () => {
    expect(convertCurrencyFromMinorUnit(0)).toBe(0);
    expect(convertCurrencyFromMinorUnit(-1250)).toBe(-12.5);
  });

  it("assumes two digits for an unknown or missing currency", () => {
    expect(convertCurrencyFromMinorUnit(1250, "NOPE")).toBe(12.5);
    expect(convertCurrencyFromMinorUnit(1250, null)).toBe(12.5);
  });
});

describe("convertCurrencyFromMinorUnit with ISO 4217 minor units", () => {
  it("divides by the ISO minor unit, not Intl's display digits", () => {
    expect(convertCurrencyFromMinorUnit(100_000, "HUF")).toBe(1000);
    expect(convertCurrencyFromMinorUnit(100_000, "IDR")).toBe(1000);
    expect(convertCurrencyFromMinorUnit(1_000_000, "IQD")).toBe(1000);
    expect(convertCurrencyFromMinorUnit(100_000, "huf")).toBe(1000);
  });
});

describe("convertCurrencyFromMinorUnit non-numbers", () => {
  it("returns NaN for a missing or non-number amount", () => {
    expect(convertCurrencyFromMinorUnit(undefined)).toBeNaN();
    expect(convertCurrencyFromMinorUnit(null, "USD")).toBeNaN();
    expect(convertCurrencyFromMinorUnit("12" as unknown as number)).toBeNaN();
  });
});
