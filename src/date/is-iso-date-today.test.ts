import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getTodayISODate, isISODateToday } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 12, 0, 0));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("isISODateToday", () => {
  it("returns true for an instant within today's local day", () => {
    expect(isISODateToday(new Date(2024, 0, 15, 9, 0).toISOString())).toBe(true);
  });

  it("returns false for yesterday and tomorrow", () => {
    expect(isISODateToday(new Date(2024, 0, 14, 12).toISOString())).toBe(false);
    expect(isISODateToday(new Date(2024, 0, 16, 12).toISOString())).toBe(false);
  });

  it("returns false for garbage input instead of throwing", () => {
    expect(isISODateToday("junk")).toBe(false);
    expect(isISODateToday("")).toBe(false);
  });

  // A bare date used to be read as UTC midnight, which is yesterday west of UTC.
  it("treats today's YYYY-MM-DD as today in every time zone", () => {
    expect(isISODateToday(getTodayISODate())).toBe(true);
    expect(isISODateToday("2024-01-15")).toBe(true);
    expect(isISODateToday("2024-01-16")).toBe(false);
  });

  it("returns false for null and non-ISO strings", () => {
    expect(isISODateToday(null)).toBe(false);
    expect(isISODateToday("Mon Jan 15 2024")).toBe(false);
  });
});
