import { describe, expect, it } from "vitest";
import { formatNumberToDecimal } from "./index.js";

describe("formatNumberToDecimal", () => {
  it("fixes the number to the requested decimal places", () => {
    expect(formatNumberToDecimal(1.23456, 2)).toBe("1.23");
    expect(formatNumberToDecimal(5, 2)).toBe("5.00");
  });

  it("rounds rather than truncating", () => {
    expect(formatNumberToDecimal(2.675, 1)).toBe("2.7");
  });

  it("handles zero decimals and negatives", () => {
    expect(formatNumberToDecimal(3.6, 0)).toBe("4");
    expect(formatNumberToDecimal(-1.005, 1)).toBe("-1.0");
  });
});

describe("formatNumberToDecimal guards", () => {
  it("returns an empty string for missing and non-finite values", () => {
    expect(formatNumberToDecimal(null, 2)).toBe("");
    expect(formatNumberToDecimal(undefined, 2)).toBe("");
    expect(formatNumberToDecimal(Number.NaN, 2)).toBe("");
    expect(formatNumberToDecimal(Number.POSITIVE_INFINITY, 2)).toBe("");
    expect(formatNumberToDecimal(Number.NEGATIVE_INFINITY, 2)).toBe("");
  });

  it("clamps out-of-range decimals instead of throwing", () => {
    expect(formatNumberToDecimal(1.5, 101)).toBe((1.5).toFixed(100));
    expect(formatNumberToDecimal(1.5, -1)).toBe("2");
  });
});

describe("formatNumberToDecimal rounding", () => {
  // toFixed rounds the binary value, so 1.005 came out "1.00".
  it("rounds half-way values half away from zero", () => {
    expect(formatNumberToDecimal(1.005, 2)).toBe("1.01");
    expect(formatNumberToDecimal(-1.005, 2)).toBe("-1.01");
    expect(formatNumberToDecimal(1.45, 1)).toBe("1.5");
  });

  it("keeps the ungrouped, plain-digit shape", () => {
    expect(formatNumberToDecimal(1234567.891, 2)).toBe("1234567.89");
    expect(formatNumberToDecimal(1e21, 2)).toBe("1000000000000000000000.00");
    expect(formatNumberToDecimal(0, 0)).toBe("0");
  });
});

describe("formatNumberToDecimal negative zero", () => {
  // -0.001 to 2 places showed as "-0.00".
  it("never shows a minus on a value that rounds to zero", () => {
    expect(formatNumberToDecimal(-0, 2)).toBe("0.00");
    expect(formatNumberToDecimal(-0.001, 2)).toBe("0.00");
    expect(formatNumberToDecimal(-0.4, 0)).toBe("0");
    expect(formatNumberToDecimal(-0.005, 2)).toBe("-0.01");
  });
});

describe("formatNumberToDecimal locale", () => {
  it("uses the locale's decimal mark, still ungrouped", () => {
    expect(formatNumberToDecimal(1234.5, 2, { locale: "de-DE" })).toBe("1234,50");
    expect(formatNumberToDecimal(-0.001, 2, { locale: "de-DE" })).toBe("0,00");
  });

  it("stays en-US by default and for null options", () => {
    expect(formatNumberToDecimal(1234.5, 2, null)).toBe("1234.50");
  });

  it("returns an empty string for a missing value whatever the locale", () => {
    expect(formatNumberToDecimal(null, 2, { locale: "de-DE" })).toBe("");
    expect(formatNumberToDecimal(Number.NaN, 2, { locale: "de-DE" })).toBe("");
  });
});
