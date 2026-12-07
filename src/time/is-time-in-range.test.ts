import { describe, expect, it } from "vitest";
import { getTimeDifferenceInMillis, isTimeInRange, parseTimeString } from "./index.js";

describe("parsing and ranges", () => {
  it("parses, diffs, and range-checks", () => {
    expect(parseTimeString("14:30")).toEqual({ hours: 14, minutes: 30, seconds: 0 });
    expect(getTimeDifferenceInMillis("14:00", "16:30")).toBe(9_000_000);
    expect(isTimeInRange("14:00", "09:00", "17:00")).toBe(true);
    expect(isTimeInRange("18:00", "09:00", "17:00")).toBe(false);
  });

  it("treats both range ends as inclusive", () => {
    expect(isTimeInRange("09:00", "09:00", "17:00")).toBe(true);
    expect(isTimeInRange("17:00", "09:00", "17:00")).toBe(true);
    expect(isTimeInRange("08:59", "09:00", "17:00")).toBe(false);
  });

  it("returns a signed difference", () => {
    expect(getTimeDifferenceInMillis("16:30", "14:00")).toBe(-9_000_000);
  });

  it("parses seconds when present", () => {
    expect(parseTimeString("14:30:45")).toEqual({ hours: 14, minutes: 30, seconds: 45 });
  });

  // A range across midnight used to be false for every time.
  it("treats a start later than the end as a range across midnight", () => {
    expect(isTimeInRange("23:00", "22:00", "06:00")).toBe(true);
    expect(isTimeInRange("00:00", "22:00", "06:00")).toBe(true);
    expect(isTimeInRange("06:00", "22:00", "06:00")).toBe(true);
    expect(isTimeInRange("22:00", "22:00", "06:00")).toBe(true);
    expect(isTimeInRange("12:00", "22:00", "06:00")).toBe(false);
    expect(isTimeInRange("06:01", "22:00", "06:00")).toBe(false);
  });

  it("matches only that time when start and end are equal", () => {
    expect(isTimeInRange("09:00", "09:00", "09:00")).toBe(true);
    expect(isTimeInRange("09:01", "09:00", "09:00")).toBe(false);
  });

  // Garbage used to read as 00:00, so it fell inside any range starting at midnight.
  it("is false for an invalid or missing time, start or end", () => {
    expect(isTimeInRange("garbage", "00:00", "17:00")).toBe(false);
    expect(isTimeInRange("25:99", "00:00", "23:59")).toBe(false);
    expect(isTimeInRange("12:00", "garbage", "17:00")).toBe(false);
    expect(isTimeInRange("12:00", "09:00", "")).toBe(false);
    expect(isTimeInRange(null, "00:00", "23:59")).toBe(false);
    expect(isTimeInRange("12:00", undefined, "23:59")).toBe(false);
  });
});
