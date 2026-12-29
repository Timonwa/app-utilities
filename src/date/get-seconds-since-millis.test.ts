import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getSecondsSinceMillis } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getSecondsSinceMillis", () => {
  it("rounds a partial second down", () => {
    expect(getSecondsSinceMillis(Date.parse("2024-01-15T11:58:29.750Z"))).toBe(90);
    expect(getSecondsSinceMillis(Date.parse("2024-01-15T11:59:59.999Z"))).toBe(0);
  });

  it("stays at 0 until the moment arrives, then counts", () => {
    const start = Date.parse("2024-01-15T12:00:02.000Z");
    expect(getSecondsSinceMillis(start)).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(getSecondsSinceMillis(start)).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(getSecondsSinceMillis(start)).toBe(2);
  });

  it("returns NaN for null, undefined, NaN, infinities and out-of-range millis", () => {
    expect(getSecondsSinceMillis(null)).toBeNaN();
    expect(getSecondsSinceMillis(undefined)).toBeNaN();
    expect(getSecondsSinceMillis(Number.NaN)).toBeNaN();
    expect(getSecondsSinceMillis(Number.POSITIVE_INFINITY)).toBeNaN();
    expect(getSecondsSinceMillis(Number.NEGATIVE_INFINITY)).toBeNaN();
    expect(getSecondsSinceMillis(8.64e15 + 1)).toBeNaN();
  });
});
