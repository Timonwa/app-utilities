import { describe, expect, it } from "vitest";
import { getCurrencyFractionDigits } from "./index.js";

describe("getCurrencyFractionDigits", () => {
  it("returns ISO 4217 minor units", () => {
    expect(getCurrencyFractionDigits("USD")).toBe(2);
    expect(getCurrencyFractionDigits("NGN")).toBe(2);
    expect(getCurrencyFractionDigits("JPY")).toBe(0);
    expect(getCurrencyFractionDigits("KWD")).toBe(3);
  });

  // Intl reports display digits: 0 for all of these.
  it("uses ISO minor units where Intl's display digits differ", () => {
    expect(getCurrencyFractionDigits("HUF")).toBe(2);
    expect(getCurrencyFractionDigits("IDR")).toBe(2);
    expect(getCurrencyFractionDigits("PKR")).toBe(2);
    expect(getCurrencyFractionDigits("COP")).toBe(2);
    expect(getCurrencyFractionDigits("IQD")).toBe(3);
  });

  it("reads the code case-insensitively", () => {
    expect(getCurrencyFractionDigits("huf")).toBe(2);
    expect(getCurrencyFractionDigits("kwd")).toBe(3);
  });

  it("falls back to 2 for an unknown or missing code", () => {
    expect(getCurrencyFractionDigits("NOPE")).toBe(2);
    expect(getCurrencyFractionDigits("")).toBe(2);
    expect(getCurrencyFractionDigits(null)).toBe(2);
    expect(getCurrencyFractionDigits(undefined)).toBe(2);
  });
});
