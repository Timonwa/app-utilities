import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getTodayIsoDate } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getTodayIsoDate", () => {
  it("returns the local calendar date, not the UTC one", () => {
    vi.setSystemTime(new Date(2024, 0, 15, 23, 30));
    expect(getTodayIsoDate()).toBe("2024-01-15");
    vi.setSystemTime(new Date(2024, 0, 15, 0, 30));
    expect(getTodayIsoDate()).toBe("2024-01-15");
  });

  it("returns the date in a timeZone when one is given", () => {
    vi.setSystemTime(new Date("2024-01-15T23:30:00Z"));
    expect(getTodayIsoDate({ timeZone: "Africa/Lagos" })).toBe("2024-01-16");
    expect(getTodayIsoDate({ timeZone: "America/New_York" })).toBe("2024-01-15");
  });

  it("returns an empty string for an unknown timeZone", () => {
    vi.setSystemTime(new Date("2024-01-15T12:00:00Z"));
    expect(getTodayIsoDate({ timeZone: "Mars/Olympus" })).toBe("");
  });
});
