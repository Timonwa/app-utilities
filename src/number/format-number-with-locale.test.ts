import { describe, expect, it } from "vitest";
import { formatNumberWithLocale } from "./index.js";

describe("formatNumberWithLocale", () => {
  it("formats per the requested locale", () => {
    expect(formatNumberWithLocale(1_234_567.89, { locale: "de-DE" })).toBe(
      "1.234.567,89",
    );
    expect(formatNumberWithLocale(1_234_567.89, { locale: "en-US" })).toBe(
      "1,234,567.89",
    );
  });

  it("passes the other options through to Intl", () => {
    expect(formatNumberWithLocale(0.5, { locale: "en-US", style: "percent" })).toBe(
      "50%",
    );
    expect(
      formatNumberWithLocale(1.5, { locale: "en-US", minimumFractionDigits: 2 }),
    ).toBe("1.50");
  });

  // It defaulted to en-US; every other locale-aware formatter defaults to the runtime's.
  it("defaults to the runtime locale", () => {
    expect(formatNumberWithLocale(1234.5)).toBe(new Intl.NumberFormat().format(1234.5));
    expect(formatNumberWithLocale(1234.5, null)).toBe(
      new Intl.NumberFormat().format(1234.5),
    );
  });
});

describe("formatNumberWithLocale guards", () => {
  it("returns an empty string for missing and non-finite values", () => {
    expect(formatNumberWithLocale(null)).toBe("");
    expect(formatNumberWithLocale(undefined)).toBe("");
    expect(formatNumberWithLocale(Number.NaN, { locale: "en-US" })).toBe("");
    expect(formatNumberWithLocale(Number.POSITIVE_INFINITY, { locale: "en-US" })).toBe(
      "",
    );
    expect(formatNumberWithLocale(Number.NEGATIVE_INFINITY, { locale: "en-US" })).toBe(
      "",
    );
  });

  it("falls back to the runtime locale for an invalid one", () => {
    expect(formatNumberWithLocale(1234.5, { locale: "en_US" })).toBe(
      new Intl.NumberFormat().format(1234.5),
    );
  });

  it("returns an empty string for options Intl rejects", () => {
    expect(
      formatNumberWithLocale(1.5, { locale: "en-US", maximumFractionDigits: 101 }),
    ).toBe("");
  });
});

describe("formatNumberWithLocale negative zero", () => {
  it("never shows a minus on a value that rounds to zero", () => {
    expect(formatNumberWithLocale(-0, { locale: "en-US" })).toBe("0");
    expect(
      formatNumberWithLocale(-0.0001, { locale: "en-US", maximumFractionDigits: 2 }),
    ).toBe("0");
  });

  it("lets an explicit signDisplay win", () => {
    expect(formatNumberWithLocale(-0, { locale: "en-US", signDisplay: "auto" })).toBe(
      "-0",
    );
    expect(formatNumberWithLocale(5, { locale: "en-US", signDisplay: "always" })).toBe(
      "+5",
    );
  });
});
