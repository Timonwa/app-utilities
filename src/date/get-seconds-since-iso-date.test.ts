import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getSecondsSinceIsoDate } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getSecondsSinceIsoDate", () => {
  it("rounds a partial second down", () => {
    expect(getSecondsSinceIsoDate("2024-01-15T11:58:29.750Z")).toBe(90);
    expect(getSecondsSinceIsoDate("2024-01-15T11:59:59.999Z")).toBe(0);
  });

  it("stays at 0 until the moment arrives, then counts", () => {
    const start = "2024-01-15T12:00:02.000Z";
    expect(getSecondsSinceIsoDate(start)).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(getSecondsSinceIsoDate(start)).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(getSecondsSinceIsoDate(start)).toBe(2);
  });

  it("reads a bare YYYY-MM-DD as local midnight", () => {
    vi.setSystemTime(new Date(2024, 0, 15, 4));
    expect(getSecondsSinceIsoDate("2024-01-15")).toBe(14_400);
  });

  it("applies an offset", () => {
    const isoString = "2024-01-15T12:00:00+01:00";
    expect(getSecondsSinceIsoDate(isoString)).toBe(3600);
  });

  it("returns NaN for null, undefined and strings that aren't ISO", () => {
    expect(getSecondsSinceIsoDate(null)).toBeNaN();
    expect(getSecondsSinceIsoDate(undefined)).toBeNaN();
    expect(getSecondsSinceIsoDate("")).toBeNaN();
    expect(getSecondsSinceIsoDate("junk")).toBeNaN();
    expect(getSecondsSinceIsoDate("2024-02-31")).toBeNaN();
  });
});
