import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getMillisSinceMillis } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getMillisSinceMillis", () => {
  it("counts up from a moment that has passed", () => {
    expect(getMillisSinceMillis(Date.parse("2024-01-15T11:58:29.750Z"))).toBe(90_250);
    expect(getMillisSinceMillis(Date.parse("2024-01-15T11:59:59.999Z"))).toBe(1);
  });

  it("stays at 0 until the moment arrives, then counts", () => {
    const start = Date.parse("2024-01-15T12:00:02.000Z");
    expect(getMillisSinceMillis(start)).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(getMillisSinceMillis(start)).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(getMillisSinceMillis(start)).toBe(2000);
  });

  it("returns NaN for null, undefined, NaN, infinities and out-of-range millis", () => {
    expect(getMillisSinceMillis(null)).toBeNaN();
    expect(getMillisSinceMillis(undefined)).toBeNaN();
    expect(getMillisSinceMillis(Number.NaN)).toBeNaN();
    expect(getMillisSinceMillis(Number.POSITIVE_INFINITY)).toBeNaN();
    expect(getMillisSinceMillis(Number.NEGATIVE_INFINITY)).toBeNaN();
    expect(getMillisSinceMillis(8.64e15 + 1)).toBeNaN();
  });
});
