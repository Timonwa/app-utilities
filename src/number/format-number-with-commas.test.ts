import { describe, expect, it } from "vitest";
import { formatNumberWithCommas } from "./index.js";

describe("formatNumberWithCommas", () => {
  it("separates thousands with commas", () => {
    expect(formatNumberWithCommas(1_234_567)).toBe("1,234,567");
  });

  it("defaults to zero decimal places", () => {
    expect(formatNumberWithCommas(1234.56)).toBe("1,235");
  });

  it("pads and truncates to the requested decimals", () => {
    expect(formatNumberWithCommas(1_234_567.891, 2)).toBe("1,234,567.89");
    expect(formatNumberWithCommas(5, 2)).toBe("5.00");
  });

  it("handles zero and negatives", () => {
    expect(formatNumberWithCommas(0)).toBe("0");
    expect(formatNumberWithCommas(-9876.5, 1)).toBe("-9,876.5");
  });
});

describe("formatNumberWithCommas guards", () => {
  it("returns an empty string for missing and non-finite values", () => {
    expect(formatNumberWithCommas(null)).toBe("");
    expect(formatNumberWithCommas(undefined)).toBe("");
    expect(formatNumberWithCommas(Number.NaN)).toBe("");
    expect(formatNumberWithCommas(Number.POSITIVE_INFINITY)).toBe("");
    expect(formatNumberWithCommas(Number.NEGATIVE_INFINITY)).toBe("");
  });

  it("clamps out-of-range decimals instead of throwing", () => {
    expect(formatNumberWithCommas(1234.5, 101)).toBe(`1,234.5${"0".repeat(99)}`);
    expect(formatNumberWithCommas(1234.5, -1)).toBe("1,235");
  });
});

describe("formatNumberWithCommas negative zero", () => {
  // -0.4 with no decimals showed as "-0".
  it("never shows a minus on a value that rounds to zero", () => {
    expect(formatNumberWithCommas(-0)).toBe("0");
    expect(formatNumberWithCommas(-0.4)).toBe("0");
    expect(formatNumberWithCommas(-0.001, 2)).toBe("0.00");
    expect(formatNumberWithCommas(-0.5)).toBe("-1");
  });
});
