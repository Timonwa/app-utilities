import { describe, expect, it } from "vitest";
import { convertDateToUnixSeconds, convertUnixSecondsToDate } from "./index.js";

describe("convertDateToUnixSeconds", () => {
  it("returns unix seconds", () => {
    expect(convertDateToUnixSeconds(new Date(Date.UTC(2024, 0, 15)))).toBe(1_705_276_800);
    expect(convertDateToUnixSeconds(new Date(0))).toBe(0);
    expect(convertDateToUnixSeconds(new Date(-1000))).toBe(-1);
  });

  it("keeps milliseconds as a fraction instead of rounding", () => {
    expect(convertDateToUnixSeconds(new Date(1_705_276_800_123))).toBe(1_705_276_800.123);
  });

  it("round-trips with convertUnixSecondsToDate", () => {
    const date = new Date(2_151_836_262_925);
    expect(convertUnixSecondsToDate(convertDateToUnixSeconds(date))).toEqual(date);
  });

  it("returns NaN for an invalid Date, null and undefined", () => {
    expect(convertDateToUnixSeconds(new Date("junk"))).toBeNaN();
    expect(convertDateToUnixSeconds(null)).toBeNaN();
    expect(convertDateToUnixSeconds(undefined)).toBeNaN();
  });
});
