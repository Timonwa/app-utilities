import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getStartOfTodayMillis } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 10, 30));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getStartOfTodayMillis", () => {
  it("returns today's local midnight", () => {
    expect(getStartOfTodayMillis()).toBe(new Date(2024, 0, 15).getTime());
  });

  it("is always at or before now", () => {
    expect(getStartOfTodayMillis()).toBeLessThanOrEqual(Date.now());
  });

  it("returns today's midnight in a timeZone when one is given", () => {
    vi.setSystemTime(new Date("2024-01-15T23:30:00.000Z"));
    expect(getStartOfTodayMillis({ timeZone: "Africa/Lagos" })).toBe(
      Date.UTC(2024, 0, 15, 23),
    );
  });
});
