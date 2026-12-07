import { describe, expect, it } from "vitest";
import { EVENING_UTC_SECONDS, SECONDS } from "./_test-helpers.js";
import { formatFirestoreTimestampToIsoDate } from "./index.js";

describe("formatFirestoreTimestampToIsoDate", () => {
  it("returns the LOCAL calendar date as YYYY-MM-DD", () => {
    expect(formatFirestoreTimestampToIsoDate(new Date(2024, 0, 15, 23, 30))).toBe(
      "2024-01-15",
    );
  });

  it("accepts underscore-prefixed wire shapes", () => {
    const local = new Date(2024, 0, 15, 12, 0);
    expect(
      formatFirestoreTimestampToIsoDate({
        _seconds: Math.floor(local.getTime() / 1000),
        _nanoseconds: 0,
      }),
    ).toBe("2024-01-15");
  });

  it("returns the default fallback for unparseable input", () => {
    expect(formatFirestoreTimestampToIsoDate("junk")).toBe("—");
    expect(formatFirestoreTimestampToIsoDate(null)).toBe("—");
  });

  it("honours a custom fallback", () => {
    expect(formatFirestoreTimestampToIsoDate(undefined, { fallback: "never" })).toBe(
      "never",
    );
  });

  describe("with a timeZone", () => {
    const wire = { _seconds: EVENING_UTC_SECONDS };

    it("returns the calendar date in the given zone", () => {
      expect(formatFirestoreTimestampToIsoDate(wire, { timeZone: "Asia/Tokyo" })).toBe(
        "2024-01-16",
      );
      expect(formatFirestoreTimestampToIsoDate(wire, { timeZone: "UTC" })).toBe(
        "2024-01-15",
      );
      expect(
        formatFirestoreTimestampToIsoDate(
          { _seconds: SECONDS },
          { timeZone: "America/New_York" },
        ),
      ).toBe("2024-01-14");
    });

    it("takes the fallback from the options object, defaulting to an em dash", () => {
      expect(formatFirestoreTimestampToIsoDate(null, { fallback: "n/a" })).toBe("n/a");
      expect(formatFirestoreTimestampToIsoDate(null, {})).toBe("—");
    });

    it("returns the fallback for an unknown zone", () => {
      expect(
        formatFirestoreTimestampToIsoDate(wire, {
          timeZone: "Not/AZone",
          fallback: "n/a",
        }),
      ).toBe("n/a");
    });
  });
});
