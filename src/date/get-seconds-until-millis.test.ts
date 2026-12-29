import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getSecondsUntilMillis } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getSecondsUntilMillis", () => {
  it("rounds a partial second up", () => {
    expect(getSecondsUntilMillis(Date.parse("2024-01-15T12:01:30.250Z"))).toBe(91);
    expect(getSecondsUntilMillis(Date.parse("2024-01-15T12:00:00.001Z"))).toBe(1);
  });

  it("stops at 0 when the moment arrives and stays there", () => {
    const arrival = Date.parse("2024-01-15T12:00:02.000Z");
    expect(getSecondsUntilMillis(arrival)).toBe(2);
    vi.advanceTimersByTime(2000);
    expect(getSecondsUntilMillis(arrival)).toBe(0);
    vi.advanceTimersByTime(60_000);
    expect(getSecondsUntilMillis(arrival)).toBe(0);
  });

  it("returns NaN for null, undefined, NaN, infinities and out-of-range millis", () => {
    expect(getSecondsUntilMillis(null)).toBeNaN();
    expect(getSecondsUntilMillis(undefined)).toBeNaN();
    expect(getSecondsUntilMillis(Number.NaN)).toBeNaN();
    expect(getSecondsUntilMillis(Number.POSITIVE_INFINITY)).toBeNaN();
    expect(getSecondsUntilMillis(Number.NEGATIVE_INFINITY)).toBeNaN();
    expect(getSecondsUntilMillis(8.64e15 + 1)).toBeNaN();
  });
});
