import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getMillisUntilMillis } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getMillisUntilMillis", () => {
  it("counts down to a moment ahead", () => {
    expect(getMillisUntilMillis(Date.parse("2024-01-15T12:01:30.250Z"))).toBe(90_250);
    expect(getMillisUntilMillis(Date.parse("2024-01-15T12:00:00.001Z"))).toBe(1);
  });

  it("stops at 0 when the moment arrives and stays there", () => {
    const arrival = Date.parse("2024-01-15T12:00:02.000Z");
    expect(getMillisUntilMillis(arrival)).toBe(2000);
    vi.advanceTimersByTime(2000);
    expect(getMillisUntilMillis(arrival)).toBe(0);
    vi.advanceTimersByTime(60_000);
    expect(getMillisUntilMillis(arrival)).toBe(0);
  });

  it("returns NaN for null, undefined, NaN, infinities and out-of-range millis", () => {
    expect(getMillisUntilMillis(null)).toBeNaN();
    expect(getMillisUntilMillis(undefined)).toBeNaN();
    expect(getMillisUntilMillis(Number.NaN)).toBeNaN();
    expect(getMillisUntilMillis(Number.POSITIVE_INFINITY)).toBeNaN();
    expect(getMillisUntilMillis(Number.NEGATIVE_INFINITY)).toBeNaN();
    expect(getMillisUntilMillis(8.64e15 + 1)).toBeNaN();
  });
});
