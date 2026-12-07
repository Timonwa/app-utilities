import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MILLIS } from "./_test-helpers.js";
import { formatFirestoreTimestampToRelative } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(MILLIS));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("formatFirestoreTimestampToRelative", () => {
  it("formats past and future moments from any shape", () => {
    expect(formatFirestoreTimestampToRelative(MILLIS - 7_200_000, { locale: "en" })).toBe(
      "2 hours ago",
    );
    expect(
      formatFirestoreTimestampToRelative(
        { seconds: MILLIS / 1000 + 7200 },
        { locale: "en" },
      ),
    ).toBe("in 2 hours");
  });

  it("localises through the locale option", () => {
    expect(formatFirestoreTimestampToRelative(MILLIS - 7_200_000, { locale: "fr" })).toBe(
      "il y a 2 heures",
    );
  });

  it("falls back to an em dash for the unparseable by default", () => {
    expect(formatFirestoreTimestampToRelative("junk")).toBe("—");
  });

  it("honours a custom fallback, also for an invalid locale", () => {
    expect(formatFirestoreTimestampToRelative(null, { fallback: "n/a" })).toBe("n/a");
    expect(
      formatFirestoreTimestampToRelative(MILLIS, { locale: "en_US", fallback: "n/a" }),
    ).toBe("n/a");
  });
});
