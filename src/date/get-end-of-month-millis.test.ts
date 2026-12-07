import { describe, expect, it } from "vitest";
import { getEndOfMonthMillis } from "./index.js";

describe("getEndOfMonthMillis", () => {
  it("returns the last millisecond of the local month", () => {
    const millis = new Date(2024, 0, 15, 12).getTime();
    expect(getEndOfMonthMillis(millis)).toBe(
      new Date(2024, 0, 31, 23, 59, 59, 999).getTime(),
    );
  });

  it("handles the leap-year February", () => {
    const millis = new Date(2024, 1, 1).getTime();
    expect(new Date(getEndOfMonthMillis(millis)).getDate()).toBe(29);
  });

  it("returns the month's last millisecond in a timeZone when one is given", () => {
    expect(
      getEndOfMonthMillis(Date.UTC(2024, 1, 15), { timeZone: "America/New_York" }),
    ).toBe(Date.UTC(2024, 2, 1, 4, 59, 59, 999));
  });

  // `new Date(null)` is the epoch, so null used to give a 1970 boundary without a zone.
  it("returns NaN for null, undefined and NaN, with or without a timeZone", () => {
    expect(getEndOfMonthMillis(null)).toBeNaN();
    expect(getEndOfMonthMillis(undefined)).toBeNaN();
    expect(getEndOfMonthMillis(Number.NaN)).toBeNaN();
    expect(getEndOfMonthMillis(null, { timeZone: "UTC" })).toBeNaN();
    expect(getEndOfMonthMillis(undefined, { timeZone: "UTC" })).toBeNaN();
  });
});
