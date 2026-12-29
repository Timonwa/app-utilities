import { describe, expect, it } from "vitest";
import { convertMillisToUnixSeconds } from "./index.js";

describe("convertMillisToUnixSeconds", () => {
  it("divides millis into seconds", () => {
    expect(convertMillisToUnixSeconds(1_705_276_800_000)).toBe(1_705_276_800);
    expect(convertMillisToUnixSeconds(0)).toBe(0);
    expect(convertMillisToUnixSeconds(-86_400_000)).toBe(-86_400);
  });

  it("keeps a partial second as a fraction instead of rounding", () => {
    expect(convertMillisToUnixSeconds(1500)).toBe(1.5);
    expect(convertMillisToUnixSeconds(1_705_276_800_999)).toBe(1_705_276_800.999);
  });

  it("reaches both ends of a Date's range", () => {
    expect(convertMillisToUnixSeconds(8.64e15)).toBe(8.64e12);
    expect(convertMillisToUnixSeconds(-8.64e15)).toBe(-8.64e12);
  });

  it("returns NaN for null, undefined, NaN, infinities and out-of-range millis", () => {
    expect(convertMillisToUnixSeconds(null)).toBeNaN();
    expect(convertMillisToUnixSeconds(undefined)).toBeNaN();
    expect(convertMillisToUnixSeconds(Number.NaN)).toBeNaN();
    expect(convertMillisToUnixSeconds(Number.POSITIVE_INFINITY)).toBeNaN();
    expect(convertMillisToUnixSeconds(8.64e15 + 1)).toBeNaN();
  });
});
