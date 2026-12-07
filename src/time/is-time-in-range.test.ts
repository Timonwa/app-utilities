import { describe, expect, it } from "vitest";
import { isTimeInRange } from "./index.js";

describe("isTimeInRange", () => {
  it("checks a time against a same-day range", () => {
    expect(isTimeInRange("14:00", { start: "09:00", end: "17:00" })).toBe(true);
    expect(isTimeInRange("18:00", { start: "09:00", end: "17:00" })).toBe(false);
  });

  it("treats both range ends as inclusive", () => {
    expect(isTimeInRange("09:00", { start: "09:00", end: "17:00" })).toBe(true);
    expect(isTimeInRange("17:00", { start: "09:00", end: "17:00" })).toBe(true);
    expect(isTimeInRange("08:59", { start: "09:00", end: "17:00" })).toBe(false);
  });

  it("compares seconds when present", () => {
    expect(isTimeInRange("17:00:01", { start: "09:00", end: "17:00" })).toBe(false);
    expect(isTimeInRange("16:59:59", { start: "09:00", end: "17:00:00" })).toBe(true);
  });

  // A range across midnight used to be false for every time.
  it("treats a start later than the end as a range across midnight", () => {
    expect(isTimeInRange("23:00", { start: "22:00", end: "06:00" })).toBe(true);
    expect(isTimeInRange("00:00", { start: "22:00", end: "06:00" })).toBe(true);
    expect(isTimeInRange("06:00", { start: "22:00", end: "06:00" })).toBe(true);
    expect(isTimeInRange("22:00", { start: "22:00", end: "06:00" })).toBe(true);
    expect(isTimeInRange("12:00", { start: "22:00", end: "06:00" })).toBe(false);
    expect(isTimeInRange("06:01", { start: "22:00", end: "06:00" })).toBe(false);
  });

  it("matches only that time when start and end are equal", () => {
    expect(isTimeInRange("09:00", { start: "09:00", end: "09:00" })).toBe(true);
    expect(isTimeInRange("09:01", { start: "09:00", end: "09:00" })).toBe(false);
  });

  // Garbage used to read as 00:00, so it fell inside any range starting at midnight.
  it("returns false for an invalid or missing time, start or end", () => {
    expect(isTimeInRange("garbage", { start: "00:00", end: "17:00" })).toBe(false);
    expect(isTimeInRange("25:99", { start: "00:00", end: "23:59" })).toBe(false);
    expect(isTimeInRange("12:00", { start: "garbage", end: "17:00" })).toBe(false);
    expect(isTimeInRange("12:00", { start: "09:00", end: "" })).toBe(false);
    expect(isTimeInRange(null, { start: "00:00", end: "23:59" })).toBe(false);
    expect(isTimeInRange("12:00", { start: undefined, end: "23:59" })).toBe(false);
  });

  it("returns false for a null range", () => {
    // @ts-expect-error -- a JavaScript caller can pass null
    expect(isTimeInRange("12:00", null)).toBe(false);
  });
});
