import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubIntlWithout } from "../date/_test-helpers.js";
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

  it("honours a custom fallback", () => {
    expect(formatFirestoreTimestampToRelative(null, { fallback: "n/a" })).toBe("n/a");
  });

  // An invalid locale used to give the fallback.
  it("falls back to the runtime locale for an invalid one", () => {
    expect(
      formatFirestoreTimestampToRelative(MILLIS, { locale: "en_US", fallback: "n/a" }),
    ).toBe(formatFirestoreTimestampToRelative(MILLIS));
  });

  // Used to give the fallback on Hermes.
  it("falls back to English without Intl.RelativeTimeFormat", () => {
    stubIntlWithout("RelativeTimeFormat");
    try {
      expect(
        formatFirestoreTimestampToRelative(
          { seconds: Math.floor(Date.now() / 1000) - 7200 },
          { locale: "de" },
        ),
      ).toBe("2 hours ago");
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
