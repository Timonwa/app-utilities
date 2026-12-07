import { describe, expect, it } from "vitest";
import { addHoursToDate, addMinutesToDate } from "./index.js";

describe("addHoursToDate", () => {
  it("adds hours and minutes to a Date", () => {
    const base = new Date(2024, 0, 15, 10, 0);
    expect(addHoursToDate(base, 3).getHours()).toBe(13);
    expect(addMinutesToDate(base, 45).getMinutes()).toBe(45);
    expect(base.getHours()).toBe(10); // untouched
  });

  it("rolls the date when crossing midnight", () => {
    const late = addHoursToDate(new Date(2024, 0, 15, 23, 0), 3);
    expect(late.getDate()).toBe(16);
    expect(late.getHours()).toBe(2);
  });

  it("subtracts with a negative amount", () => {
    expect(addHoursToDate(new Date(2024, 0, 15, 10, 0), -12).getDate()).toBe(14);
  });

  // 00:30 EDT on the fall-back day: wall-clock setHours added an extra hour in New York.
  it("adds elapsed hours across a DST fall-back", () => {
    expect(addHoursToDate(new Date("2024-11-03T04:30:00.000Z"), 2).toISOString()).toBe(
      "2024-11-03T06:30:00.000Z",
    );
  });

  it("honours a fractional amount", () => {
    expect(addHoursToDate(new Date("2024-01-15T10:00:00.000Z"), 1.5).toISOString()).toBe(
      "2024-01-15T11:30:00.000Z",
    );
  });

  it("returns an Invalid Date for null and undefined instead of reading the epoch", () => {
    expect(Number.isNaN(addHoursToDate(null, 1).getTime())).toBe(true);
    expect(Number.isNaN(addHoursToDate(undefined, 1).getTime())).toBe(true);
  });
});
