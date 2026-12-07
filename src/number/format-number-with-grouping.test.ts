import { describe, expect, it } from "vitest";
import { formatNumberWithGrouping } from "./index.js";

describe("formatNumberWithGrouping", () => {
  it("separates thousands with commas", () => {
    expect(formatNumberWithGrouping(1_234_567)).toBe("1,234,567");
  });

  it("defaults to zero decimal places", () => {
    expect(formatNumberWithGrouping(1234.56)).toBe("1,235");
  });

  it("pads and truncates to the requested decimals", () => {
    expect(formatNumberWithGrouping(1_234_567.891, 2)).toBe("1,234,567.89");
    expect(formatNumberWithGrouping(5, 2)).toBe("5.00");
  });

  it("handles zero and negatives", () => {
    expect(formatNumberWithGrouping(0)).toBe("0");
    expect(formatNumberWithGrouping(-9876.5, 1)).toBe("-9,876.5");
  });
});

describe("formatNumberWithGrouping guards", () => {
  it("returns an empty string for missing and non-finite values", () => {
    expect(formatNumberWithGrouping(null)).toBe("");
    expect(formatNumberWithGrouping(undefined)).toBe("");
    expect(formatNumberWithGrouping(Number.NaN)).toBe("");
    expect(formatNumberWithGrouping(Number.POSITIVE_INFINITY)).toBe("");
    expect(formatNumberWithGrouping(Number.NEGATIVE_INFINITY)).toBe("");
  });

  it("clamps out-of-range decimals instead of throwing", () => {
    expect(formatNumberWithGrouping(1234.5, 101)).toBe(`1,234.5${"0".repeat(99)}`);
    expect(formatNumberWithGrouping(1234.5, -1)).toBe("1,235");
  });
});

describe("formatNumberWithGrouping negative zero", () => {
  // -0.4 with no decimals showed as "-0".
  it("never shows a minus on a value that rounds to zero", () => {
    expect(formatNumberWithGrouping(-0)).toBe("0");
    expect(formatNumberWithGrouping(-0.4)).toBe("0");
    expect(formatNumberWithGrouping(-0.001, 2)).toBe("0.00");
    expect(formatNumberWithGrouping(-0.5)).toBe("-1");
  });
});

describe("formatNumberWithGrouping locale", () => {
  it("uses the locale's separators when given one", () => {
    expect(formatNumberWithGrouping(1234567.891, 2, { locale: "de-DE" })).toBe(
      "1.234.567,89",
    );
    expect(formatNumberWithGrouping(1234567, 0, { locale: "en-IN" })).toBe("12,34,567");
    const french = new Intl.NumberFormat("fr-FR", {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }).format(1234.5);
    expect(formatNumberWithGrouping(1234.5, 1, { locale: "fr-FR" })).toBe(french);
  });

  it("stays en-US by default and for null options", () => {
    expect(formatNumberWithGrouping(1234.5, 1, null)).toBe("1,234.5");
    expect(formatNumberWithGrouping(1234.5, 1, {})).toBe("1,234.5");
  });

  it("falls back to the runtime locale for an invalid one", () => {
    expect(formatNumberWithGrouping(1234.5, 1, { locale: "en_US" })).toBe(
      new Intl.NumberFormat(undefined, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }).format(1234.5),
    );
  });
});
