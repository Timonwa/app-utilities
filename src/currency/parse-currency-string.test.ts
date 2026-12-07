import { describe, expect, it } from "vitest";
import { parseCurrencyString } from "./index.js";

describe("parseCurrencyString", () => {
  it("reads symbols, codes and comma thousands at the edges", () => {
    expect(parseCurrencyString("$1,234.56")).toBe(1234.56);
    expect(parseCurrencyString("₦1,234")).toBe(1234);
    expect(parseCurrencyString("₦1,234.50")).toBe(1234.5);
    expect(parseCurrencyString("1,234.50 USD")).toBe(1234.5);
    expect(parseCurrencyString("US$ 1,234")).toBe(1234);
    expect(parseCurrencyString("$.50")).toBe(0.5);
  });

  it("keeps the sign, and reads accounting parentheses as negative", () => {
    expect(parseCurrencyString("-12.5")).toBe(-12.5);
    expect(parseCurrencyString("-1,234.50")).toBe(-1234.5);
    expect(parseCurrencyString("-$1,234.50")).toBe(-1234.5);
    expect(parseCurrencyString("(1,234.50)")).toBe(-1234.5);
    expect(parseCurrencyString("($1,234.50)")).toBe(-1234.5);
    expect(parseCurrencyString("-0")).toBe(0);
  });

  // The old version guessed: "1,5" → 15, "1.234.567" → 1.234, "5 apples 3" → 53.
  it("returns null instead of guessing", () => {
    expect(parseCurrencyString("1,5")).toBeNull();
    expect(parseCurrencyString("12,34")).toBeNull();
    expect(parseCurrencyString("1,2345")).toBeNull();
    expect(parseCurrencyString("0,123")).toBeNull();
    expect(parseCurrencyString("1.234.567")).toBeNull();
    expect(parseCurrencyString("1,234.5.6")).toBeNull();
    expect(parseCurrencyString("5 apples 3")).toBeNull();
    expect(parseCurrencyString("apples 5")).toBeNull();
    expect(parseCurrencyString("(1,234.50")).toBeNull();
    expect(parseCurrencyString("(-5)")).toBeNull();
    expect(parseCurrencyString("12-")).toBeNull();
    expect(parseCurrencyString("1e5")).toBeNull();
  });

  // With both kinds present, the last separator is unambiguously the decimal point.
  it("reads the last separator as the decimal point when both kinds appear", () => {
    expect(parseCurrencyString("1.234,50")).toBe(1234.5);
    expect(parseCurrencyString("1.234,56")).toBe(1234.56);
    expect(parseCurrencyString("1,234.56")).toBe(1234.56);
    expect(parseCurrencyString("1.234.567,8")).toBe(1234567.8);
    expect(parseCurrencyString("1.234,56 €")).toBe(1234.56);
    expect(parseCurrencyString("1.23,45")).toBeNull();
    expect(parseCurrencyString("1,234,56.7")).toBeNull();
    expect(parseCurrencyString("1.234,567.8")).toBeNull();
  });

  it("reads a single separator kind as US-style unless an option says otherwise", () => {
    expect(parseCurrencyString("1,234")).toBe(1234);
    expect(parseCurrencyString("1.234")).toBe(1.234);
    expect(parseCurrencyString("12,34")).toBeNull();
    expect(parseCurrencyString(",5")).toBeNull();
  });

  it("lets the decimalSeparator option force a reading", () => {
    expect(parseCurrencyString("1.234,56", { decimalSeparator: "," })).toBe(1234.56);
    expect(parseCurrencyString("1.234,56", { decimalSeparator: "." })).toBeNull();
    expect(parseCurrencyString("12,34", { decimalSeparator: "," })).toBe(12.34);
    expect(parseCurrencyString("1,5 €", { decimalSeparator: "," })).toBe(1.5);
    expect(parseCurrencyString("1.234", { decimalSeparator: "," })).toBe(1234);
    expect(parseCurrencyString("1,234.56", { decimalSeparator: "," })).toBeNull();
  });

  // The old version returned 0 here, making "free" and "unreadable" identical.
  it("returns null for the empty and the unparseable", () => {
    expect(parseCurrencyString("free")).toBeNull();
    expect(parseCurrencyString("")).toBeNull();
    expect(parseCurrencyString("$")).toBeNull();
    expect(parseCurrencyString(null)).toBeNull();
    expect(parseCurrencyString(undefined)).toBeNull();
    expect(parseCurrencyString(`1${"0".repeat(400)}`)).toBeNull();
  });

  it("stays linear on long hostile input", () => {
    expect(parseCurrencyString(`${"1,".repeat(100_000)}x1`)).toBeNull();
    expect(parseCurrencyString(`${"1".repeat(200_000)}.`)).toBeNull();
    expect(parseCurrencyString(`1${",000".repeat(60_000)},00`)).toBeNull();
    expect(parseCurrencyString(`1${".000".repeat(60_000)},00.0`)).toBeNull();
  });
});
