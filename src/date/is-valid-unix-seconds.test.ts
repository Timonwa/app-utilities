import { describe, expect, expectTypeOf, it } from "vitest";
import { isValidUnixSeconds, type ValidUnixSeconds } from "./index.js";

describe("isValidUnixSeconds", () => {
  it("accepts seconds a Date can hold, including zero, fractions and pre-1970", () => {
    expect(isValidUnixSeconds(1_705_276_800)).toBe(true);
    expect(isValidUnixSeconds(0)).toBe(true);
    expect(isValidUnixSeconds(1.5)).toBe(true);
    expect(isValidUnixSeconds(-1)).toBe(true);
  });

  it("accepts both ends of a Date's range and nothing beyond", () => {
    expect(isValidUnixSeconds(8.64e12)).toBe(true);
    expect(isValidUnixSeconds(-8.64e12)).toBe(true);
    expect(isValidUnixSeconds(8.64e12 + 1)).toBe(false);
    expect(isValidUnixSeconds(-8.64e12 - 1)).toBe(false);
  });

  it("rejects NaN and infinities", () => {
    expect(isValidUnixSeconds(Number.NaN)).toBe(false);
    expect(isValidUnixSeconds(Number.POSITIVE_INFINITY)).toBe(false);
  });

  it("rejects non-numbers", () => {
    expect(isValidUnixSeconds("1705276800")).toBe(false);
    expect(isValidUnixSeconds(new Date(0))).toBe(false);
    expect(isValidUnixSeconds(null)).toBe(false);
    expect(isValidUnixSeconds(undefined)).toBe(false);
  });

  it("narrows to ValidUnixSeconds and keeps a failing number a number", () => {
    const value: number = Number.NaN;
    if (isValidUnixSeconds(value)) {
      expectTypeOf(value).toEqualTypeOf<ValidUnixSeconds>();
    } else {
      expectTypeOf(value).toEqualTypeOf<number>();
    }
  });
});
