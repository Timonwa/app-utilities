import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getMillisSinceDate } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getMillisSinceDate", () => {
  it("counts up from a moment that has passed", () => {
    expect(getMillisSinceDate(new Date("2024-01-15T11:58:29.750Z"))).toBe(90_250);
    expect(getMillisSinceDate(new Date("2024-01-15T11:59:59.999Z"))).toBe(1);
  });

  it("stays at 0 until the moment arrives, then counts", () => {
    const start = new Date("2024-01-15T12:00:02.000Z");
    expect(getMillisSinceDate(start)).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(getMillisSinceDate(start)).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(getMillisSinceDate(start)).toBe(2000);
  });

  it("returns NaN for an invalid Date, null and undefined", () => {
    expect(getMillisSinceDate(new Date("junk"))).toBeNaN();
    expect(getMillisSinceDate(null)).toBeNaN();
    expect(getMillisSinceDate(undefined)).toBeNaN();
  });
});
