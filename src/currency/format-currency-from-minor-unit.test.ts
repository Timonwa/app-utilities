import { describe, expect, it } from "vitest";
import { formatCurrencyFromMinorUnit } from "./index.js";

describe("formatCurrencyFromMinorUnit", () => {
  it("formats minor units with the right divisor per currency", () => {
    expect(formatCurrencyFromMinorUnit(123450, "NGN", { locale: "en-NG" })).toBe(
      "₦1,234.50",
    );
    expect(formatCurrencyFromMinorUnit(500, "JPY", { locale: "ja-JP" })).toBe("￥500");
  });

  it("divides by 1000 for three-digit currencies", () => {
    // The space Intl emits between code and number is a non-breaking one.
    expect(formatCurrencyFromMinorUnit(1500, "KWD", { locale: "en-US" })).toBe(
      "KWD\u00a01.500",
    );
  });

  it("accepts bigint amounts and keeps the sign", () => {
    expect(formatCurrencyFromMinorUnit(123450n, "NGN", { locale: "en-NG" })).toBe(
      "₦1,234.50",
    );
    expect(formatCurrencyFromMinorUnit(-123450, "NGN", { locale: "en-NG" })).toBe(
      "-₦1,234.50",
    );
  });

  it("falls back to the raw amount for an unknown currency", () => {
    expect(formatCurrencyFromMinorUnit(500, "NOPE")).toBe("500");
  });
});

describe("formatCurrencyFromMinorUnit with ISO 4217 minor units", () => {
  // Intl's display digits for HUF and IDR are 0, which used to make the divisor 1.
  it("divides by the ISO minor unit and keeps Intl's display digits", () => {
    expect(formatCurrencyFromMinorUnit(100_000, "HUF", { locale: "en-US" })).toBe(
      "HUF\u00a01,000",
    );
    expect(formatCurrencyFromMinorUnit(12_345, "HUF", { locale: "en-US" })).toBe(
      "HUF\u00a0123",
    );
    expect(formatCurrencyFromMinorUnit(150_000, "IDR", { locale: "en-US" })).toBe(
      "IDR\u00a01,500",
    );
    expect(formatCurrencyFromMinorUnit(1_000_000, "iqd", { locale: "en-US" })).toBe(
      "IQD\u00a01,000",
    );
  });
});

describe("formatCurrencyFromMinorUnit guards", () => {
  // A missing price must not read as "$0.00", which looks free.
  it("returns an empty string for missing and non-finite amounts", () => {
    expect(formatCurrencyFromMinorUnit(null, "USD", { locale: "en-US" })).toBe("");
    expect(formatCurrencyFromMinorUnit(undefined, "USD", { locale: "en-US" })).toBe("");
    expect(formatCurrencyFromMinorUnit(Number.NaN, "USD", { locale: "en-US" })).toBe("");
    expect(
      formatCurrencyFromMinorUnit(Number.POSITIVE_INFINITY, "USD", { locale: "en-US" }),
    ).toBe("");
    expect(
      formatCurrencyFromMinorUnit(Number.NEGATIVE_INFINITY, "USD", { locale: "en-US" }),
    ).toBe("");
  });

  it("falls back to the runtime locale for an invalid one", () => {
    expect(formatCurrencyFromMinorUnit(1250, "USD", { locale: "en_US" })).toBe(
      formatCurrencyFromMinorUnit(1250, "USD"),
    );
  });

  it("tolerates null options", () => {
    expect(formatCurrencyFromMinorUnit(1250, "USD", null)).toBe(
      formatCurrencyFromMinorUnit(1250, "USD"),
    );
  });
});
