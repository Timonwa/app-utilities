import { describe, expect, it } from "vitest";
import { getEndOfMonthMillis, getStartOfMonthMillis } from "./index.js";

describe("getStartOfMonthMillis", () => {
  it("returns the month's first instant, and getEndOfMonthMillis its last", () => {
    const mid = new Date(2024, 0, 15, 12).getTime();
    expect(new Date(getStartOfMonthMillis(mid)).getDate()).toBe(1);
    expect(new Date(getEndOfMonthMillis(mid)).getDate()).toBe(31);
  });

  it("zeroes the clock, not just the day", () => {
    const start = new Date(
      getStartOfMonthMillis(new Date(2024, 0, 15, 12, 30).getTime()),
    );
    expect([start.getHours(), start.getMinutes(), start.getSeconds()]).toEqual([0, 0, 0]);
  });

  it("is idempotent", () => {
    const once = getStartOfMonthMillis(new Date(2024, 0, 15, 12).getTime());
    expect(getStartOfMonthMillis(once)).toBe(once);
  });

  // 23:30 UTC on Jan 31 is already February in Lagos.
  it("returns the month's first instant in a timeZone when one is given", () => {
    expect(
      getStartOfMonthMillis(Date.UTC(2024, 0, 31, 23, 30), { timeZone: "Africa/Lagos" }),
    ).toBe(Date.UTC(2024, 0, 31, 23));
    expect(getStartOfMonthMillis(0, { timeZone: "Mars/Olympus" })).toBeNaN();
  });

  // `new Date(null)` is the epoch, so null used to give a 1970 boundary without a zone.
  it("returns NaN for null, undefined and NaN, with or without a timeZone", () => {
    expect(getStartOfMonthMillis(null)).toBeNaN();
    expect(getStartOfMonthMillis(undefined)).toBeNaN();
    expect(getStartOfMonthMillis(Number.NaN)).toBeNaN();
    expect(getStartOfMonthMillis(null, { timeZone: "UTC" })).toBeNaN();
    expect(getStartOfMonthMillis(undefined, { timeZone: "UTC" })).toBeNaN();
  });
});
