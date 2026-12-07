import { describe, expect, it } from "vitest";
import { isValidCurrencyAmount } from "./index.js";

describe("isValidCurrencyAmount", () => {
  it("accepts finite non-negative amounts", () => {
    expect(isValidCurrencyAmount(12.5)).toBe(true);
    expect(isValidCurrencyAmount(0)).toBe(true);
  });

  it("rejects negatives and the non-finite", () => {
    expect(isValidCurrencyAmount(-1)).toBe(false);
    expect(isValidCurrencyAmount(Number.NaN)).toBe(false);
    expect(isValidCurrencyAmount(Number.POSITIVE_INFINITY)).toBe(false);
  });

  it("rejects null and undefined", () => {
    expect(isValidCurrencyAmount(null)).toBe(false);
    expect(isValidCurrencyAmount(undefined)).toBe(false);
  });
});
