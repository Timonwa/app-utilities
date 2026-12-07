import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isFirestoreTimestampToday } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 12, 0, 0));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("isFirestoreTimestampToday", () => {
  it("returns true anywhere within today's local day", () => {
    expect(isFirestoreTimestampToday(new Date(2024, 0, 15, 0, 0, 1))).toBe(true);
    expect(isFirestoreTimestampToday(new Date(2024, 0, 15, 23, 59, 59))).toBe(true);
  });

  it("returns false for yesterday and tomorrow", () => {
    expect(isFirestoreTimestampToday(new Date(2024, 0, 14, 23, 59))).toBe(false);
    expect(isFirestoreTimestampToday(new Date(2024, 0, 16, 0, 1))).toBe(false);
  });

  it("returns false for unparseable values instead of guessing", () => {
    expect(isFirestoreTimestampToday("junk")).toBe(false);
    expect(isFirestoreTimestampToday(undefined)).toBe(false);
  });

  it("uses the timeZone's calendar day when one is given", () => {
    vi.setSystemTime(new Date("2024-01-15T23:30:00Z"));
    expect(
      isFirestoreTimestampToday(
        { seconds: Date.UTC(2024, 0, 16, 0, 30) / 1000 },
        {
          timeZone: "Africa/Lagos",
        },
      ),
    ).toBe(true);
    expect(
      isFirestoreTimestampToday(
        { seconds: Date.UTC(2024, 0, 15, 12) / 1000 },
        {
          timeZone: "Africa/Lagos",
        },
      ),
    ).toBe(false);
    expect(isFirestoreTimestampToday(new Date(), { timeZone: "Mars/Olympus" })).toBe(
      false,
    );
  });
});
