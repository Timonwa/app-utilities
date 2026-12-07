import { describe, expect, it } from "vitest";
import { formatNumberAsPercent } from "./index.js";

describe("formatNumberAsPercent", () => {
  it("multiplies a 0-1 value by 100 and appends a percent sign", () => {
    expect(formatNumberAsPercent(0.123)).toBe("12.3%");
    expect(formatNumberAsPercent(1)).toBe("100.0%");
  });

  it("defaults to one decimal place", () => {
    expect(formatNumberAsPercent(0.5)).toBe("50.0%");
  });

  it("honours a custom decimals argument", () => {
    expect(formatNumberAsPercent(0.12345, 2)).toBe("12.35%");
    expect(formatNumberAsPercent(0.5, 0)).toBe("50%");
  });

  it("handles zero and values above one", () => {
    expect(formatNumberAsPercent(0)).toBe("0.0%");
    expect(formatNumberAsPercent(1.5)).toBe("150.0%");
  });
});

describe("formatNumberAsPercent guards", () => {
  it("returns an empty string for missing and non-finite values", () => {
    expect(formatNumberAsPercent(null)).toBe("");
    expect(formatNumberAsPercent(undefined)).toBe("");
    expect(formatNumberAsPercent(Number.NaN)).toBe("");
    expect(formatNumberAsPercent(Number.POSITIVE_INFINITY)).toBe("");
    expect(formatNumberAsPercent(Number.NEGATIVE_INFINITY)).toBe("");
  });

  it("clamps out-of-range decimals instead of throwing", () => {
    expect(formatNumberAsPercent(0.5, 101)).toBe(`${(50).toFixed(100)}%`);
    expect(formatNumberAsPercent(0.5, -1)).toBe("50%");
  });
});

describe("formatNumberAsPercent rounding", () => {
  // (0.01005 * 100).toFixed(2) is "1.00", rounding the binary value.
  it("rounds half-way values on the decimal", () => {
    expect(formatNumberAsPercent(0.01005, 2)).toBe("1.01%");
    expect(formatNumberAsPercent(0.00145)).toBe("0.1%");
    expect(formatNumberAsPercent(0.0015)).toBe("0.2%");
  });

  it("keeps the ungrouped shape and the sign", () => {
    expect(formatNumberAsPercent(12.345)).toBe("1234.5%");
    expect(formatNumberAsPercent(-0.123)).toBe("-12.3%");
    expect(formatNumberAsPercent(1e20, 0)).toBe("10000000000000000000000%");
  });
});

describe("formatNumberAsPercent negative zero", () => {
  // A small negative rounded to zero showed as "-0.0%".
  it("never shows a minus on a value that rounds to zero", () => {
    expect(formatNumberAsPercent(-0)).toBe("0.0%");
    expect(formatNumberAsPercent(-0.0001)).toBe("0.0%");
    expect(formatNumberAsPercent(-0.004, 0)).toBe("0%");
    expect(formatNumberAsPercent(-0.006, 0)).toBe("-1%");
  });
});

describe("formatNumberAsPercent locale", () => {
  // "de" gave "12.3%"; German writes "12,3 %".
  it("uses the locale's decimal mark and percent pattern", () => {
    const expected = new Intl.NumberFormat("de", {
      style: "percent",
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }).format(0.123);
    expect(formatNumberAsPercent(0.123, 1, { locale: "de" })).toBe(expected);
    expect(expected.replace(/[\u00a0\u202f]/g, " ")).toBe("12,3 %");
  });

  it("stays en-US by default and for null options", () => {
    expect(formatNumberAsPercent(0.123, 1, null)).toBe("12.3%");
    expect(formatNumberAsPercent(12.345, 0, { locale: "en-US" })).toBe("1235%");
  });
});
