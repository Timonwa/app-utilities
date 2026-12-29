import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isUnixSecondsInPast } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T00:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("isUnixSecondsInPast", () => {
  it("returns true strictly before now", () => {
    expect(isUnixSecondsInPast(1_705_276_799)).toBe(true);
  });

  it("returns false for now itself and the future", () => {
    expect(isUnixSecondsInPast(1_705_276_800)).toBe(false);
    expect(isUnixSecondsInPast(1_705_276_801)).toBe(false);
  });

  it("compares to the millisecond, not the whole second", () => {
    vi.advanceTimersByTime(500);
    expect(isUnixSecondsInPast(1_705_276_800.499)).toBe(true);
    expect(isUnixSecondsInPast(1_705_276_800.501)).toBe(false);
  });

  it("returns false for null and undefined instead of reading the epoch", () => {
    expect(isUnixSecondsInPast(null)).toBe(false);
    expect(isUnixSecondsInPast(undefined)).toBe(false);
  });

  it("returns false for NaN, infinities and seconds beyond a Date's range", () => {
    expect(isUnixSecondsInPast(Number.NaN)).toBe(false);
    expect(isUnixSecondsInPast(Number.NEGATIVE_INFINITY)).toBe(false);
    expect(isUnixSecondsInPast(-1e20)).toBe(false);
  });
});
