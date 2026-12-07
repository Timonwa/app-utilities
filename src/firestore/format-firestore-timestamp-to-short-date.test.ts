import { describe, expect, it } from "vitest";
import { EVENING_UTC_SECONDS } from "./_test-helpers.js";
import { formatFirestoreTimestampToShortDate } from "./index.js";

describe("formatFirestoreTimestampToShortDate", () => {
  it("formats a numeric short date for the given locale", () => {
    expect(
      formatFirestoreTimestampToShortDate(new Date(2024, 0, 15, 12), {
        locale: "en-US",
      }),
    ).toBe("1/15/24");
  });

  it("respects day-first locales", () => {
    expect(
      formatFirestoreTimestampToShortDate(new Date(2024, 0, 15, 12), {
        locale: "en-GB",
      }),
    ).toBe("15/01/24");
  });

  it("returns the default fallback for unparseable input", () => {
    expect(formatFirestoreTimestampToShortDate("junk")).toBe("—");
  });

  it("honours a custom fallback", () => {
    expect(formatFirestoreTimestampToShortDate(null, { fallback: "n/a" })).toBe("n/a");
  });

  describe("with a timeZone", () => {
    const wire = { _seconds: EVENING_UTC_SECONDS };

    it("formats on the given zone's calendar", () => {
      expect(
        formatFirestoreTimestampToShortDate(wire, {
          locale: "en-US",
          timeZone: "Asia/Tokyo",
        }),
      ).toBe("1/16/24");
      expect(
        formatFirestoreTimestampToShortDate(wire, { locale: "en-GB", timeZone: "UTC" }),
      ).toBe("15/01/24");
    });

    it("returns the fallback for an unknown zone instead of throwing", () => {
      expect(formatFirestoreTimestampToShortDate(wire, { timeZone: "Not/AZone" })).toBe(
        "—",
      );
    });
  });
});
