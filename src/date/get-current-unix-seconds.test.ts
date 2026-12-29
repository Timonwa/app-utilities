import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getCurrentUnixSeconds } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T00:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getCurrentUnixSeconds", () => {
  it("returns the clock in seconds", () => {
    expect(getCurrentUnixSeconds()).toBe(1_705_276_800);
  });

  it("stays a whole number until the next second starts", () => {
    vi.advanceTimersByTime(999);
    expect(getCurrentUnixSeconds()).toBe(1_705_276_800);
    vi.advanceTimersByTime(1);
    expect(getCurrentUnixSeconds()).toBe(1_705_276_801);
  });

  it("rounds down, not towards zero, on a clock set before 1970", () => {
    vi.setSystemTime(new Date(-1));
    expect(getCurrentUnixSeconds()).toBe(-1);
  });
});
