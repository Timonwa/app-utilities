import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isUnixSecondsToday } from "./index.js";

describe("isUnixSecondsToday", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2024, 0, 15, 12));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("includes the first and last instants of the local day", () => {
    expect(isUnixSecondsToday(new Date(2024, 0, 15).getTime() / 1000)).toBe(true);
    expect(
      isUnixSecondsToday(new Date(2024, 0, 15, 23, 59, 59, 999).getTime() / 1000),
    ).toBe(true);
    expect(isUnixSecondsToday(new Date(2024, 0, 16).getTime() / 1000)).toBe(false);
    expect(isUnixSecondsToday(new Date(2024, 0, 14, 23, 59, 59).getTime() / 1000)).toBe(
      false,
    );
  });

  // 23:30 UTC is already 00:30 on Jan 16 in Lagos.
  it("uses the timeZone's calendar day, not the runtime's", () => {
    vi.setSystemTime(new Date("2024-01-15T23:30:00.000Z"));
    const jan15Noon = Date.UTC(2024, 0, 15, 12) / 1000;
    const jan16 = Date.UTC(2024, 0, 16, 0, 30) / 1000;
    expect(isUnixSecondsToday(jan16, { timeZone: "Africa/Lagos" })).toBe(true);
    expect(isUnixSecondsToday(jan15Noon, { timeZone: "Africa/Lagos" })).toBe(false);
    expect(isUnixSecondsToday(jan15Noon, { timeZone: "UTC" })).toBe(true);
  });

  it("returns false for null, undefined, NaN, out-of-range seconds and an unknown zone", () => {
    expect(isUnixSecondsToday(null)).toBe(false);
    expect(isUnixSecondsToday(undefined)).toBe(false);
    expect(isUnixSecondsToday(Number.NaN)).toBe(false);
    expect(isUnixSecondsToday(1e20)).toBe(false);
    expect(isUnixSecondsToday(Date.now() / 1000, { timeZone: "Mars/Olympus" })).toBe(
      false,
    );
  });
});
