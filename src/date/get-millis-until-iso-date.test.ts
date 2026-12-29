import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getMillisUntilIsoDate } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getMillisUntilIsoDate", () => {
  it("counts down to a moment ahead", () => {
    expect(getMillisUntilIsoDate("2024-01-15T12:01:30.250Z")).toBe(90_250);
    expect(getMillisUntilIsoDate("2024-01-15T12:00:00.001Z")).toBe(1);
  });

  it("stops at 0 when the moment arrives and stays there", () => {
    const arrival = "2024-01-15T12:00:02.000Z";
    expect(getMillisUntilIsoDate(arrival)).toBe(2000);
    vi.advanceTimersByTime(2000);
    expect(getMillisUntilIsoDate(arrival)).toBe(0);
    vi.advanceTimersByTime(60_000);
    expect(getMillisUntilIsoDate(arrival)).toBe(0);
  });

  it("reads a bare YYYY-MM-DD as local midnight", () => {
    vi.setSystemTime(new Date(2024, 0, 14, 20));
    expect(getMillisUntilIsoDate("2024-01-15")).toBe(14_400_000);
  });

  it("applies an offset", () => {
    const isoString = "2024-01-15T14:00:00+01:00";
    expect(getMillisUntilIsoDate(isoString)).toBe(3_600_000);
  });

  it("returns NaN for null, undefined and strings that aren't ISO", () => {
    expect(getMillisUntilIsoDate(null)).toBeNaN();
    expect(getMillisUntilIsoDate(undefined)).toBeNaN();
    expect(getMillisUntilIsoDate("")).toBeNaN();
    expect(getMillisUntilIsoDate("junk")).toBeNaN();
    expect(getMillisUntilIsoDate("2024-02-31")).toBeNaN();
  });
});
