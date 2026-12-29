import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isUnixSecondsInFuture } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T00:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("isUnixSecondsInFuture", () => {
  it("returns true strictly after now", () => {
    expect(isUnixSecondsInFuture(1_705_276_801)).toBe(true);
  });

  it("returns false for now itself and the past", () => {
    expect(isUnixSecondsInFuture(1_705_276_800)).toBe(false);
    expect(isUnixSecondsInFuture(1_705_276_799)).toBe(false);
  });

  it("compares to the millisecond, not the whole second", () => {
    vi.advanceTimersByTime(500);
    expect(isUnixSecondsInFuture(1_705_276_800.499)).toBe(false);
    expect(isUnixSecondsInFuture(1_705_276_800.501)).toBe(true);
  });

  it("returns false for null and undefined instead of reading the epoch", () => {
    expect(isUnixSecondsInFuture(null)).toBe(false);
    expect(isUnixSecondsInFuture(undefined)).toBe(false);
  });

  it("returns false for NaN, infinities and seconds beyond a Date's range", () => {
    expect(isUnixSecondsInFuture(Number.NaN)).toBe(false);
    expect(isUnixSecondsInFuture(Number.POSITIVE_INFINITY)).toBe(false);
    expect(isUnixSecondsInFuture(1e20)).toBe(false);
  });
});
