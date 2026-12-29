import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getMillisSinceIsoDate } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getMillisSinceIsoDate", () => {
  it("counts up from a moment that has passed", () => {
    expect(getMillisSinceIsoDate("2024-01-15T11:58:29.750Z")).toBe(90_250);
    expect(getMillisSinceIsoDate("2024-01-15T11:59:59.999Z")).toBe(1);
  });

  it("stays at 0 until the moment arrives, then counts", () => {
    const start = "2024-01-15T12:00:02.000Z";
    expect(getMillisSinceIsoDate(start)).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(getMillisSinceIsoDate(start)).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(getMillisSinceIsoDate(start)).toBe(2000);
  });

  it("reads a bare YYYY-MM-DD as local midnight", () => {
    vi.setSystemTime(new Date(2024, 0, 15, 4));
    expect(getMillisSinceIsoDate("2024-01-15")).toBe(14_400_000);
  });

  it("applies an offset", () => {
    const isoString = "2024-01-15T12:00:00+01:00";
    expect(getMillisSinceIsoDate(isoString)).toBe(3_600_000);
  });

  it("returns NaN for null, undefined and strings that aren't ISO", () => {
    expect(getMillisSinceIsoDate(null)).toBeNaN();
    expect(getMillisSinceIsoDate(undefined)).toBeNaN();
    expect(getMillisSinceIsoDate("")).toBeNaN();
    expect(getMillisSinceIsoDate("junk")).toBeNaN();
    expect(getMillisSinceIsoDate("2024-02-31")).toBeNaN();
  });
});
