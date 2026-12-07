import { describe, expect, it } from "vitest";
import { formatNumberAsOrdinal } from "./index.js";

describe("formatNumberAsOrdinal", () => {
  it("handles the teens, which naive %10 gets wrong", () => {
    expect(formatNumberAsOrdinal(1)).toBe("1st");
    expect(formatNumberAsOrdinal(2)).toBe("2nd");
    expect(formatNumberAsOrdinal(11)).toBe("11th");
    expect(formatNumberAsOrdinal(13)).toBe("13th");
    expect(formatNumberAsOrdinal(22)).toBe("22nd");
    expect(formatNumberAsOrdinal(101)).toBe("101st");
  });

  it("keeps the teens as th through the hundreds", () => {
    expect(formatNumberAsOrdinal(111)).toBe("111th");
    expect(formatNumberAsOrdinal(112)).toBe("112th");
    expect(formatNumberAsOrdinal(113)).toBe("113th");
  });

  it("covers rd and zero", () => {
    expect(formatNumberAsOrdinal(3)).toBe("3rd");
    expect(formatNumberAsOrdinal(23)).toBe("23rd");
    expect(formatNumberAsOrdinal(0)).toBe("0th");
  });
});

describe("formatNumberAsOrdinal edges", () => {
  it("takes the suffix from the absolute value of a negative", () => {
    expect(formatNumberAsOrdinal(-1)).toBe("-1st");
    expect(formatNumberAsOrdinal(-2)).toBe("-2nd");
    expect(formatNumberAsOrdinal(-11)).toBe("-11th");
    expect(formatNumberAsOrdinal(-23)).toBe("-23rd");
    expect(formatNumberAsOrdinal(-112)).toBe("-112th");
  });

  it("returns an empty string for fractions, NaN, infinities and missing values", () => {
    expect(formatNumberAsOrdinal(1.5)).toBe("");
    expect(formatNumberAsOrdinal(Number.NaN)).toBe("");
    expect(formatNumberAsOrdinal(Number.POSITIVE_INFINITY)).toBe("");
    expect(formatNumberAsOrdinal(Number.NEGATIVE_INFINITY)).toBe("");
    expect(formatNumberAsOrdinal(null)).toBe("");
    expect(formatNumberAsOrdinal(undefined)).toBe("");
  });

  it("writes every digit of a huge integer instead of exponent notation", () => {
    expect(formatNumberAsOrdinal(1e21)).toBe("1000000000000000000000th");
    expect(formatNumberAsOrdinal(-0)).toBe("0th");
  });
});
