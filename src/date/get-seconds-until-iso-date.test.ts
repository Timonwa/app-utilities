import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getSecondsUntilIsoDate } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getSecondsUntilIsoDate", () => {
  it("rounds a partial second up", () => {
    expect(getSecondsUntilIsoDate("2024-01-15T12:01:30.250Z")).toBe(91);
    expect(getSecondsUntilIsoDate("2024-01-15T12:00:00.001Z")).toBe(1);
  });

  it("stops at 0 when the moment arrives and stays there", () => {
    const arrival = "2024-01-15T12:00:02.000Z";
    expect(getSecondsUntilIsoDate(arrival)).toBe(2);
    vi.advanceTimersByTime(2000);
    expect(getSecondsUntilIsoDate(arrival)).toBe(0);
    vi.advanceTimersByTime(60_000);
    expect(getSecondsUntilIsoDate(arrival)).toBe(0);
  });

  it("reads a bare YYYY-MM-DD as local midnight", () => {
    vi.setSystemTime(new Date(2024, 0, 14, 20));
    expect(getSecondsUntilIsoDate("2024-01-15")).toBe(14_400);
  });

  it("applies an offset", () => {
    const isoString = "2024-01-15T14:00:00+01:00";
    expect(getSecondsUntilIsoDate(isoString)).toBe(3600);
  });

  it("returns NaN for null, undefined and strings that aren't ISO", () => {
    expect(getSecondsUntilIsoDate(null)).toBeNaN();
    expect(getSecondsUntilIsoDate(undefined)).toBeNaN();
    expect(getSecondsUntilIsoDate("")).toBeNaN();
    expect(getSecondsUntilIsoDate("junk")).toBeNaN();
    expect(getSecondsUntilIsoDate("2024-02-31")).toBeNaN();
  });
});
