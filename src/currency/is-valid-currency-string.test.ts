import { describe, expect, it } from "vitest";
import { isValidCurrencyString } from "./index.js";

describe("isValidCurrencyString", () => {
  it("accepts symbol-and-separator amounts", () => {
    expect(isValidCurrencyString("₦1,200.50")).toBe(true);
    expect(isValidCurrencyString("$99")).toBe(true);
    expect(isValidCurrencyString("1.234,50")).toBe(true);
  });

  it("accepts zero", () => {
    expect(isValidCurrencyString("0")).toBe(true);
  });

  it("rejects unparseable strings", () => {
    expect(isValidCurrencyString("free")).toBe(false);
    expect(isValidCurrencyString("")).toBe(false);
    expect(isValidCurrencyString(null)).toBe(false);
  });

  // Inherited from parseCurrencyString, which no longer guesses.
  it("rejects ambiguous strings", () => {
    expect(isValidCurrencyString("1,5")).toBe(false);
    expect(isValidCurrencyString("5 apples 3")).toBe(false);
    expect(isValidCurrencyString("1.23,45")).toBe(false);
  });

  it("rejects negative amounts", () => {
    expect(isValidCurrencyString("-5.00")).toBe(false);
    expect(isValidCurrencyString("(5.00)")).toBe(false);
  });
});
