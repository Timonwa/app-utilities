import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getTodayIsoDate, isIsoDateToday } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 12, 0, 0));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("isIsoDateToday", () => {
  it("returns true for an instant within today's local day", () => {
    expect(isIsoDateToday(new Date(2024, 0, 15, 9, 0).toISOString())).toBe(true);
  });

  it("returns false for yesterday and tomorrow", () => {
    expect(isIsoDateToday(new Date(2024, 0, 14, 12).toISOString())).toBe(false);
    expect(isIsoDateToday(new Date(2024, 0, 16, 12).toISOString())).toBe(false);
  });

  it("returns false for garbage input instead of throwing", () => {
    expect(isIsoDateToday("junk")).toBe(false);
    expect(isIsoDateToday("")).toBe(false);
  });

  // A bare date used to be read as UTC midnight, which is yesterday west of UTC.
  it("treats today's YYYY-MM-DD as today in every time zone", () => {
    expect(isIsoDateToday(getTodayIsoDate())).toBe(true);
    expect(isIsoDateToday("2024-01-15")).toBe(true);
    expect(isIsoDateToday("2024-01-16")).toBe(false);
  });

  it("returns false for null and non-ISO strings", () => {
    expect(isIsoDateToday(null)).toBe(false);
    expect(isIsoDateToday("Mon Jan 15 2024")).toBe(false);
  });

  it("reads a bare date as that day in the timeZone and compares there", () => {
    vi.setSystemTime(new Date("2024-01-15T23:30:00.000Z"));
    expect(isIsoDateToday("2024-01-16", { timeZone: "Africa/Lagos" })).toBe(true);
    expect(isIsoDateToday("2024-01-15", { timeZone: "Africa/Lagos" })).toBe(false);
    expect(isIsoDateToday("2024-01-15T23:00:00Z", { timeZone: "UTC" })).toBe(true);
    expect(isIsoDateToday("2024-01-16", { timeZone: "Mars/Olympus" })).toBe(false);
  });
});
