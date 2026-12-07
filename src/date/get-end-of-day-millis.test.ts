import { describe, expect, it } from "vitest";
import { getEndOfDayMillis } from "./index.js";

describe("getEndOfDayMillis", () => {
  it("returns the last millisecond of the local day", () => {
    const millis = new Date(2024, 0, 15, 10, 30).getTime();
    expect(getEndOfDayMillis(millis)).toBe(
      new Date(2024, 0, 15, 23, 59, 59, 999).getTime(),
    );
  });

  it("is idempotent at the boundary itself", () => {
    const end = new Date(2024, 0, 15, 23, 59, 59, 999).getTime();
    expect(getEndOfDayMillis(end)).toBe(end);
  });

  // The fall-back day is 25 hours long in New York.
  it("returns the day's last millisecond in a timeZone when one is given", () => {
    expect(
      getEndOfDayMillis(Date.UTC(2024, 10, 3, 12), { timeZone: "America/New_York" }),
    ).toBe(Date.UTC(2024, 10, 4, 4, 59, 59, 999));
  });

  // `new Date(null)` is the epoch, so null used to give a 1970 boundary without a zone.
  it("returns NaN for null, undefined and NaN, with or without a timeZone", () => {
    expect(getEndOfDayMillis(null)).toBeNaN();
    expect(getEndOfDayMillis(undefined)).toBeNaN();
    expect(getEndOfDayMillis(Number.NaN)).toBeNaN();
    expect(getEndOfDayMillis(null, { timeZone: "UTC" })).toBeNaN();
    expect(getEndOfDayMillis(undefined, { timeZone: "UTC" })).toBeNaN();
  });
});
