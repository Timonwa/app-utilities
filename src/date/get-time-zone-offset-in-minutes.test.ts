import { describe, expect, it } from "vitest";
import { getTimeZoneOffsetInMinutes } from "./index.js";

describe("getTimeZoneOffsetInMinutes", () => {
  it("reads fixed, DST and non-hour offsets", () => {
    const winter = new Date("2026-01-15T12:00:00Z");
    const summer = new Date("2026-07-15T12:00:00Z");
    expect(getTimeZoneOffsetInMinutes(winter, "Africa/Lagos")).toBe(60);
    expect(getTimeZoneOffsetInMinutes(winter, "America/New_York")).toBe(-300);
    expect(getTimeZoneOffsetInMinutes(summer, "America/New_York")).toBe(-240);
    expect(getTimeZoneOffsetInMinutes(winter, "Asia/Kolkata")).toBe(330);
    expect(getTimeZoneOffsetInMinutes(winter, "Asia/Kathmandu")).toBe(345);
    expect(getTimeZoneOffsetInMinutes(winter, "UTC")).toBe(0);
  });

  it("is exact at midnight, where some engines print hour 24", () => {
    expect(
      getTimeZoneOffsetInMinutes(new Date("2026-01-15T23:00:00Z"), "Africa/Lagos"),
    ).toBe(60);
  });

  it("returns null for an unknown zone or an invalid date", () => {
    expect(getTimeZoneOffsetInMinutes(new Date(2024, 0, 15), "Mars/Olympus")).toBeNull();
    expect(getTimeZoneOffsetInMinutes(new Date(""), "UTC")).toBeNull();
    expect(getTimeZoneOffsetInMinutes(null, "UTC")).toBeNull();
    expect(getTimeZoneOffsetInMinutes(new Date(2024, 0, 15), "")).toBeNull();
  });
});
