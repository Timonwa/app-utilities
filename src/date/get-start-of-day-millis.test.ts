import { describe, expect, it } from "vitest";
import { getStartOfDayMillis } from "./index.js";

describe("getStartOfDayMillis", () => {
  it("returns local midnight of that day", () => {
    const millis = new Date(2024, 0, 15, 10, 30).getTime();
    expect(getStartOfDayMillis(millis)).toBe(new Date(2024, 0, 15).getTime());
  });

  it("is idempotent at midnight itself", () => {
    const midnight = new Date(2024, 0, 15).getTime();
    expect(getStartOfDayMillis(midnight)).toBe(midnight);
  });

  it("returns midnight in a timeZone when one is given", () => {
    expect(
      getStartOfDayMillis(Date.UTC(2024, 2, 10, 16), { timeZone: "America/New_York" }),
    ).toBe(Date.UTC(2024, 2, 10, 5));
  });

  // Santiago skips 00:00–01:00 on 2024-09-08, so the day starts at 01:00.
  it("starts the day after the gap when DST skips midnight", () => {
    expect(
      getStartOfDayMillis(Date.UTC(2024, 8, 8, 15), { timeZone: "America/Santiago" }),
    ).toBe(Date.UTC(2024, 8, 8, 4));
  });

  it("returns NaN for an unknown timeZone", () => {
    expect(getStartOfDayMillis(0, { timeZone: "Mars/Olympus" })).toBeNaN();
  });

  // `new Date(null)` is the epoch, so null used to give a 1970 boundary without a zone.
  it("returns NaN for null, undefined and NaN, with or without a timeZone", () => {
    expect(getStartOfDayMillis(null)).toBeNaN();
    expect(getStartOfDayMillis(undefined)).toBeNaN();
    expect(getStartOfDayMillis(Number.NaN)).toBeNaN();
    expect(getStartOfDayMillis(null, { timeZone: "UTC" })).toBeNaN();
    expect(getStartOfDayMillis(undefined, { timeZone: "UTC" })).toBeNaN();
  });
});
