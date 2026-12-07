import { describe, expect, it } from "vitest";
import { formatCurrencyAmountWithoutSymbol } from "./index.js";

const EN_US = { locale: "en-US" };

describe("formatCurrencyAmountWithoutSymbol", () => {
  it("adds thousands separators and two fixed decimals, no symbol", () => {
    expect(formatCurrencyAmountWithoutSymbol(1234.5, EN_US)).toBe("1,234.50");
    expect(formatCurrencyAmountWithoutSymbol(0, EN_US)).toBe("0.00");
  });

  it("rounds extra precision half away from zero", () => {
    expect(formatCurrencyAmountWithoutSymbol(9.999, EN_US)).toBe("10.00");
    expect(formatCurrencyAmountWithoutSymbol(1.005, EN_US)).toBe("1.01");
  });

  it("respects the locale's separators", () => {
    expect(formatCurrencyAmountWithoutSymbol(1234.5, { locale: "de-DE" })).toBe(
      "1.234,50",
    );
  });

  it("formats negatives", () => {
    expect(formatCurrencyAmountWithoutSymbol(-1234.5, EN_US)).toBe("-1,234.50");
  });
});

describe("formatCurrencyAmountWithoutSymbol guards", () => {
  // A missing price must not read as "0.00", which looks free.
  it("returns an empty string for missing and non-finite amounts", () => {
    expect(formatCurrencyAmountWithoutSymbol(null, EN_US)).toBe("");
    expect(formatCurrencyAmountWithoutSymbol(undefined, EN_US)).toBe("");
    expect(formatCurrencyAmountWithoutSymbol(Number.NaN, EN_US)).toBe("");
    expect(formatCurrencyAmountWithoutSymbol(Number.POSITIVE_INFINITY, EN_US)).toBe("");
    expect(formatCurrencyAmountWithoutSymbol(Number.NEGATIVE_INFINITY, EN_US)).toBe("");
  });

  it("falls back to the runtime locale for a missing or invalid one", () => {
    const runtimeFormatted = new Intl.NumberFormat(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(1234.5);
    expect(formatCurrencyAmountWithoutSymbol(1234.5, { locale: "en_US" })).toBe(
      runtimeFormatted,
    );
    expect(formatCurrencyAmountWithoutSymbol(1234.5)).toBe(runtimeFormatted);
    expect(formatCurrencyAmountWithoutSymbol(1234.5, null)).toBe(runtimeFormatted);
  });
});

describe("formatCurrencyAmountWithoutSymbol with a currency", () => {
  // Two fixed decimals showed yen, which has none, as "1,500.00".
  it("uses the currency's display digits", () => {
    expect(
      formatCurrencyAmountWithoutSymbol(1500, { locale: "en-US", currency: "JPY" }),
    ).toBe("1,500");
    expect(
      formatCurrencyAmountWithoutSymbol(1234.5, { locale: "en-US", currency: "KWD" }),
    ).toBe("1,234.500");
    expect(
      formatCurrencyAmountWithoutSymbol(1234.5, { locale: "de-DE", currency: "EUR" }),
    ).toBe("1.234,50");
    expect(
      formatCurrencyAmountWithoutSymbol(1500.4, { locale: "en-US", currency: "jpy" }),
    ).toBe("1,500");
  });

  it("keeps two decimals with a currency Intl rejects", () => {
    expect(
      formatCurrencyAmountWithoutSymbol(1500, { locale: "en-US", currency: "US" }),
    ).toBe("1,500.00");
  });

  it("returns an empty string for a missing amount with a currency", () => {
    expect(
      formatCurrencyAmountWithoutSymbol(null, { locale: "en-US", currency: "JPY" }),
    ).toBe("");
  });
});

describe("formatCurrencyAmountWithoutSymbol negative zero", () => {
  // A refund that rounds to nothing showed as "-0.00".
  it("never shows a minus on an amount that rounds to zero", () => {
    expect(formatCurrencyAmountWithoutSymbol(-0, EN_US)).toBe("0.00");
    expect(formatCurrencyAmountWithoutSymbol(-0.001, EN_US)).toBe("0.00");
    expect(
      formatCurrencyAmountWithoutSymbol(-0.4, { locale: "en-US", currency: "JPY" }),
    ).toBe("0");
  });
});
