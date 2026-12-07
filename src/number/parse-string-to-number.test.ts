import { describe, expect, it } from "vitest";
import { parseStringToNumber } from "./index.js";

describe("parseStringToNumber", () => {
  // Number("") is 0 in JS — an empty amount field must not become "free".
  it("returns null for empty and junk, per the parse contract", () => {
    expect(parseStringToNumber("12.5")).toBe(12.5);
    expect(parseStringToNumber("")).toBeNull();
    expect(parseStringToNumber("  ")).toBeNull();
    expect(parseStringToNumber("abc")).toBeNull();
  });

  it("parses signs, exponents, and padded input", () => {
    expect(parseStringToNumber("-3.5")).toBe(-3.5);
    expect(parseStringToNumber("1e3")).toBe(1000);
    expect(parseStringToNumber(" 12.5 ")).toBe(12.5);
  });

  it("rejects values that parse to the non-finite", () => {
    expect(parseStringToNumber("Infinity")).toBeNull();
  });
});

describe("parseStringToNumber decimal grammar", () => {
  // Number() reads all three as integers in base 16, 2 and 8.
  it("rejects hex, binary and octal literals", () => {
    expect(parseStringToNumber("0x10")).toBeNull();
    expect(parseStringToNumber("0b11")).toBeNull();
    expect(parseStringToNumber("0o17")).toBeNull();
    expect(parseStringToNumber("0X1F")).toBeNull();
  });

  it("accepts every plain decimal form", () => {
    expect(parseStringToNumber("+5")).toBe(5);
    expect(parseStringToNumber(".5")).toBe(0.5);
    expect(parseStringToNumber("5.")).toBe(5);
    expect(parseStringToNumber("1.5E-3")).toBe(0.0015);
    expect(parseStringToNumber("007")).toBe(7);
  });

  it("rejects other non-decimal input", () => {
    expect(parseStringToNumber(".")).toBeNull();
    expect(parseStringToNumber("1_000")).toBeNull();
    expect(parseStringToNumber("1,000")).toBeNull();
    expect(parseStringToNumber("1e")).toBeNull();
    expect(parseStringToNumber("--1")).toBeNull();
    expect(parseStringToNumber("1e400")).toBeNull();
    expect(parseStringToNumber(null)).toBeNull();
    expect(parseStringToNumber(undefined)).toBeNull();
  });

  it("stays linear on long hostile input", () => {
    expect(parseStringToNumber(`${"1".repeat(200_000)}x`)).toBeNull();
  });
});

describe("parseStringToNumber precision", () => {
  // Number("9007199254740993") is 9007199254740992: a different number than was written.
  it("returns null past Number.MAX_SAFE_INTEGER", () => {
    expect(parseStringToNumber("9007199254740991")).toBe(Number.MAX_SAFE_INTEGER);
    expect(parseStringToNumber("-9007199254740991")).toBe(-Number.MAX_SAFE_INTEGER);
    expect(parseStringToNumber("9007199254740993")).toBeNull();
    expect(parseStringToNumber("1e21")).toBeNull();
  });

  it("reads negative zero as 0", () => {
    expect(Object.is(parseStringToNumber("-0"), 0)).toBe(true);
  });
});
