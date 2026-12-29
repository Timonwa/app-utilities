import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getSecondsUntilDate } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getSecondsUntilDate", () => {
  it("rounds a partial second up", () => {
    expect(getSecondsUntilDate(new Date("2024-01-15T12:01:30.250Z"))).toBe(91);
    expect(getSecondsUntilDate(new Date("2024-01-15T12:00:00.001Z"))).toBe(1);
  });

  it("stops at 0 when the moment arrives and stays there", () => {
    const arrival = new Date("2024-01-15T12:00:02.000Z");
    expect(getSecondsUntilDate(arrival)).toBe(2);
    vi.advanceTimersByTime(2000);
    expect(getSecondsUntilDate(arrival)).toBe(0);
    vi.advanceTimersByTime(60_000);
    expect(getSecondsUntilDate(arrival)).toBe(0);
  });

  it("returns NaN for an invalid Date, null and undefined", () => {
    expect(getSecondsUntilDate(new Date("junk"))).toBeNaN();
    expect(getSecondsUntilDate(null)).toBeNaN();
    expect(getSecondsUntilDate(undefined)).toBeNaN();
  });
});
