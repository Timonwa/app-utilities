import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getCurrentIsoString } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T10:30:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("getCurrentIsoString", () => {
  it("returns now as a full ISO string", () => {
    expect(getCurrentIsoString()).toBe("2024-01-15T10:30:00.000Z");
  });

  it("moves with the clock", () => {
    vi.advanceTimersByTime(1500);
    expect(getCurrentIsoString()).toBe("2024-01-15T10:30:01.500Z");
  });
});
