import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isIsoDateToday, isMillisToday } from "./index.js";

describe("isMillisToday", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2024, 0, 15, 12));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("agrees with isIsoDateToday for now and disagrees for two days ago", () => {
    expect(isIsoDateToday(new Date().toISOString())).toBe(true);
    expect(isMillisToday(Date.now())).toBe(true);
    expect(isMillisToday(Date.now() - 86_400_000 * 2)).toBe(false);
  });

  it("includes the first and last instants of the local day", () => {
    expect(isMillisToday(new Date(2024, 0, 15).getTime())).toBe(true);
    expect(isMillisToday(new Date(2024, 0, 15, 23, 59, 59, 999).getTime())).toBe(true);
    expect(isMillisToday(new Date(2024, 0, 16).getTime())).toBe(false);
  });

  it("rejects non-finite input", () => {
    expect(isMillisToday(Number.NaN)).toBe(false);
    expect(isMillisToday(Number.POSITIVE_INFINITY)).toBe(false);
  });

  // 23:30 UTC is already 00:30 on Jan 16 in Lagos.
  it("uses the timeZone's calendar day, not the runtime's", () => {
    vi.setSystemTime(new Date("2024-01-15T23:30:00.000Z"));
    expect(
      isMillisToday(Date.UTC(2024, 0, 16, 0, 30), { timeZone: "Africa/Lagos" }),
    ).toBe(true);
    expect(isMillisToday(Date.UTC(2024, 0, 15, 12), { timeZone: "Africa/Lagos" })).toBe(
      false,
    );
    expect(isMillisToday(Date.UTC(2024, 0, 15, 12), { timeZone: "UTC" })).toBe(true);
  });

  it("returns false for an unknown timeZone or null", () => {
    expect(isMillisToday(Date.now(), { timeZone: "Mars/Olympus" })).toBe(false);
    expect(isMillisToday(null, { timeZone: "UTC" })).toBe(false);
  });
});
