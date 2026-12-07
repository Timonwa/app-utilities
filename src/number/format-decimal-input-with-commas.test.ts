import { describe, expect, it } from "vitest";
import { formatDecimalInputWithCommas } from "./index.js";

describe("formatDecimalInputWithCommas", () => {
  it("survives partial typing", () => {
    expect(formatDecimalInputWithCommas("1234.5")).toBe("1,234.5");
    expect(formatDecimalInputWithCommas("1234.")).toBe("1,234.");
  });

  it("accepts a number, as API-fed form values arrive", () => {
    expect(formatDecimalInputWithCommas(1234567.8)).toBe("1,234,567.8");
  });

  it("keeps a bare leading decimal typable", () => {
    expect(formatDecimalInputWithCommas(".5")).toBe(".5");
  });

  it("groups plain integers and passes empty through", () => {
    expect(formatDecimalInputWithCommas("1234567")).toBe("1,234,567");
    expect(formatDecimalInputWithCommas("")).toBe("");
  });
});

describe("formatDecimalInputWithCommas digit strings", () => {
  // Reading the integer part through Number rounded it past 2^53.
  it("groups long digit strings without changing a digit", () => {
    expect(formatDecimalInputWithCommas("12345678901234567890")).toBe(
      "12,345,678,901,234,567,890",
    );
    expect(formatDecimalInputWithCommas("9007199254740993.123456789012345")).toBe(
      "9,007,199,254,740,993.123456789012345",
    );
  });

  it("regroups commas already in the value, as a controlled field re-renders it", () => {
    expect(formatDecimalInputWithCommas("1,234")).toBe("1,234");
    expect(formatDecimalInputWithCommas("1,2345")).toBe("12,345");
  });

  it("drops leading zeros but keeps one before the point", () => {
    expect(formatDecimalInputWithCommas("007")).toBe("7");
    expect(formatDecimalInputWithCommas("000.50")).toBe("0.50");
    expect(formatDecimalInputWithCommas("0")).toBe("0");
  });

  it("keeps a lone point typable and the sign of a negative number", () => {
    expect(formatDecimalInputWithCommas(".")).toBe(".");
    expect(formatDecimalInputWithCommas(-1234.5)).toBe("-1,234.5");
    expect(formatDecimalInputWithCommas("-1234")).toBe("-1,234");
  });

  it("writes every digit of a number String() would put in exponent notation", () => {
    expect(formatDecimalInputWithCommas(1e21)).toBe("1,000,000,000,000,000,000,000");
    expect(formatDecimalInputWithCommas(1e-7)).toBe("0.0000001");
  });
});

describe("formatDecimalInputWithCommas guards", () => {
  it("returns an empty string for input with no digits", () => {
    expect(formatDecimalInputWithCommas(null)).toBe("");
    expect(formatDecimalInputWithCommas(undefined)).toBe("");
    expect(formatDecimalInputWithCommas("abc")).toBe("");
    expect(formatDecimalInputWithCommas("NaN")).toBe("");
    expect(formatDecimalInputWithCommas("-")).toBe("");
    expect(formatDecimalInputWithCommas(Number.NaN)).toBe("");
    expect(formatDecimalInputWithCommas(Number.POSITIVE_INFINITY)).toBe("");
  });

  it("returns an empty string for anything but digits, one point and a sign", () => {
    expect(formatDecimalInputWithCommas("1.2.3")).toBe("");
    expect(formatDecimalInputWithCommas("12a3")).toBe("");
    expect(formatDecimalInputWithCommas("1-2")).toBe("");
  });

  it("stays linear on a 200 000-digit input", () => {
    const grouped = formatDecimalInputWithCommas("1".repeat(200_000));
    expect(grouped.replaceAll(",", "")).toBe("1".repeat(200_000));
    expect(formatDecimalInputWithCommas(`${"1".repeat(200_000)}x`)).toBe("");
  });
});
