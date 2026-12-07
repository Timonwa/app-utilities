import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getEndOfTodayMillis } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 10, 30));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getEndOfTodayMillis", () => {
  it("returns the last millisecond of today's local day", () => {
    expect(getEndOfTodayMillis()).toBe(new Date(2024, 0, 15, 23, 59, 59, 999).getTime());
  });

  it("is always at or after now", () => {
    expect(getEndOfTodayMillis()).toBeGreaterThanOrEqual(Date.now());
  });

  it("returns today's last millisecond in a timeZone when one is given", () => {
    vi.setSystemTime(new Date("2024-01-15T23:30:00.000Z"));
    expect(getEndOfTodayMillis({ timeZone: "Africa/Lagos" })).toBe(
      Date.UTC(2024, 0, 16, 22, 59, 59, 999),
    );
  });
});
