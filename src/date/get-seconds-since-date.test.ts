import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getSecondsSinceDate } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getSecondsSinceDate", () => {
  it("rounds a partial second down", () => {
    expect(getSecondsSinceDate(new Date("2024-01-15T11:58:29.750Z"))).toBe(90);
    expect(getSecondsSinceDate(new Date("2024-01-15T11:59:59.999Z"))).toBe(0);
  });

  it("stays at 0 until the moment arrives, then counts", () => {
    const start = new Date("2024-01-15T12:00:02.000Z");
    expect(getSecondsSinceDate(start)).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(getSecondsSinceDate(start)).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(getSecondsSinceDate(start)).toBe(2);
  });

  it("returns NaN for an invalid Date, null and undefined", () => {
    expect(getSecondsSinceDate(new Date("junk"))).toBeNaN();
    expect(getSecondsSinceDate(null)).toBeNaN();
    expect(getSecondsSinceDate(undefined)).toBeNaN();
  });
});
