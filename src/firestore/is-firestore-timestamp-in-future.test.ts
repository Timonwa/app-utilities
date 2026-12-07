import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MILLIS, SECONDS } from "./_test-helpers.js";
import { isFirestoreTimestampInFuture } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(MILLIS));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("isFirestoreTimestampInFuture", () => {
  it("returns true for a future moment in any shape", () => {
    expect(isFirestoreTimestampInFuture(MILLIS + 60_000)).toBe(true);
    expect(isFirestoreTimestampInFuture({ seconds: SECONDS + 3600 })).toBe(true);
    expect(isFirestoreTimestampInFuture("2024-01-15T01:00:00Z")).toBe(true);
  });

  it("returns false for now and a past moment", () => {
    expect(isFirestoreTimestampInFuture(MILLIS)).toBe(false);
    expect(isFirestoreTimestampInFuture(MILLIS - 60_000)).toBe(false);
  });

  it("returns false for unparseable values instead of guessing", () => {
    expect(isFirestoreTimestampInFuture("junk")).toBe(false);
    expect(isFirestoreTimestampInFuture(null)).toBe(false);
    expect(isFirestoreTimestampInFuture("2030-01-01")).toBe(false);
  });
});
