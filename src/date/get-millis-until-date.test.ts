import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getMillisUntilDate } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getMillisUntilDate", () => {
  it("counts down to a moment ahead", () => {
    expect(getMillisUntilDate(new Date("2024-01-15T12:01:30.250Z"))).toBe(90_250);
    expect(getMillisUntilDate(new Date("2024-01-15T12:00:00.001Z"))).toBe(1);
  });

  it("stops at 0 when the moment arrives and stays there", () => {
    const arrival = new Date("2024-01-15T12:00:02.000Z");
    expect(getMillisUntilDate(arrival)).toBe(2000);
    vi.advanceTimersByTime(2000);
    expect(getMillisUntilDate(arrival)).toBe(0);
    vi.advanceTimersByTime(60_000);
    expect(getMillisUntilDate(arrival)).toBe(0);
  });

  it("returns NaN for an invalid Date, null and undefined", () => {
    expect(getMillisUntilDate(new Date("junk"))).toBeNaN();
    expect(getMillisUntilDate(null)).toBeNaN();
    expect(getMillisUntilDate(undefined)).toBeNaN();
  });
});
