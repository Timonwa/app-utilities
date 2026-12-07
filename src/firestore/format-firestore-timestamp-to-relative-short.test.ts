import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubIntlWithout } from "../date/_test-helpers.js";
import { formatFirestoreTimestampToRelativeShort } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 12, 0, 0));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("formatFirestoreTimestampToRelativeShort", () => {
  it("formats a past instant compactly", () => {
    expect(formatFirestoreTimestampToRelativeShort(new Date(2024, 0, 15, 11, 55))).toBe(
      "5m ago",
    );
  });

  it("formats a future instant compactly", () => {
    expect(formatFirestoreTimestampToRelativeShort(new Date(2024, 0, 18, 12))).toBe(
      "in 3d",
    );
  });

  it("returns the fallback for unparseable input", () => {
    expect(formatFirestoreTimestampToRelativeShort("junk")).toBe("—");
    expect(formatFirestoreTimestampToRelativeShort(null, { fallback: "n/a" })).toBe(
      "n/a",
    );
  });

  it('returns "now" for the current moment', () => {
    expect(formatFirestoreTimestampToRelativeShort(new Date(2024, 0, 15, 12))).toBe(
      "now",
    );
  });

  // The second argument used to be a bare fallback string.
  it("takes the fallback from an options object", () => {
    expect(formatFirestoreTimestampToRelativeShort({}, { fallback: "—never" })).toBe(
      "—never",
    );
  });

  it("localizes through the locale option and keeps English without Intl", () => {
    const date = new Date(2024, 0, 15, 11, 55);
    const narrow = new Intl.RelativeTimeFormat("de", {
      style: "narrow",
      numeric: "always",
    });
    expect(formatFirestoreTimestampToRelativeShort(date, { locale: "de" })).toBe(
      narrow.format(-5, "minute"),
    );
    expect(formatFirestoreTimestampToRelativeShort(date, null)).toBe("5m ago");
    stubIntlWithout("RelativeTimeFormat");
    try {
      expect(formatFirestoreTimestampToRelativeShort(date, { locale: "de" })).toBe(
        "5m ago",
      );
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
