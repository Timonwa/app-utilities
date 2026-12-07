import { describe, expect, it } from "vitest";
import { INVALID_TIMESTAMP_INPUTS, SECONDS } from "./_test-helpers.js";
import {
  formatFirestoreTimestampToIsoDate,
  formatFirestoreTimestampToOrdinalDate,
  formatFirestoreTimestampToReadableDate,
  formatFirestoreTimestampToReadableDateTime,
  formatFirestoreTimestampToRelative,
  formatFirestoreTimestampToRelativeShort,
  formatFirestoreTimestampToShortDate,
  formatFirestoreTimestampToTime,
} from "./index.js";

describe("formatFirestoreTimestampToReadableDate", () => {
  const wire = { _seconds: SECONDS, _nanoseconds: 0 };
  it("formats readable, short, iso, ordinal, and time from wire shapes", () => {
    expect(formatFirestoreTimestampToReadableDate(wire, { locale: "en-US" })).toContain(
      "January",
    );
    expect(formatFirestoreTimestampToReadableDateTime(wire)).toContain("2024");
    expect(formatFirestoreTimestampToShortDate(wire, { locale: "en-US" })).toContain(
      "24",
    );
    expect(formatFirestoreTimestampToIsoDate(new Date(2024, 0, 15))).toBe("2024-01-15");
    expect(formatFirestoreTimestampToOrdinalDate(wire)).toContain("Jan");
    expect(formatFirestoreTimestampToTime(new Date(2024, 0, 15, 15, 30, 45))).toBe(
      "15:30:45",
    );
  });
  it("degrades every formatter to its fallback instead of throwing", () => {
    expect(formatFirestoreTimestampToReadableDate("junk")).toBe("—");
    expect(formatFirestoreTimestampToRelative(null, { fallback: "n/a" })).toBe("n/a");
    expect(formatFirestoreTimestampToIsoDate(undefined, { fallback: "never" })).toBe(
      "never",
    );
    expect(formatFirestoreTimestampToTime({}, { fallback: "--:--" })).toBe("--:--");
  });

  // These used to parse to an Invalid Date and throw or print "NaN-NaN-NaN", "in NaNy".
  it("degrades every formatter to its fallback for out-of-range and non-finite input", () => {
    for (const value of INVALID_TIMESTAMP_INPUTS) {
      expect(formatFirestoreTimestampToReadableDate(value)).toBe("—");
      expect(formatFirestoreTimestampToReadableDateTime(value)).toBe("—");
      expect(formatFirestoreTimestampToShortDate(value, { locale: "en-US" })).toBe("—");
      expect(formatFirestoreTimestampToIsoDate(value)).toBe("—");
      expect(formatFirestoreTimestampToOrdinalDate(value)).toBe("—");
      expect(formatFirestoreTimestampToRelative(value, { locale: "en" })).toBe("—");
      expect(formatFirestoreTimestampToRelativeShort(value)).toBe("—");
      expect(formatFirestoreTimestampToTime(value)).toBe("—");
    }
  });

  it("falls back to the runtime locale for an invalid one, in every formatter", () => {
    const options = { locale: "not a locale", fallback: "n/a" };
    const runtime = { fallback: "n/a" };
    expect(formatFirestoreTimestampToReadableDate(wire, options)).toBe(
      formatFirestoreTimestampToReadableDate(wire, runtime),
    );
    expect(formatFirestoreTimestampToReadableDateTime(wire, options)).toBe(
      formatFirestoreTimestampToReadableDateTime(wire, runtime),
    );
    expect(formatFirestoreTimestampToShortDate(wire, options)).toBe(
      formatFirestoreTimestampToShortDate(wire, runtime),
    );
    expect(formatFirestoreTimestampToRelative(wire, options)).toBe(
      formatFirestoreTimestampToRelative(wire),
    );
  });

  it("localises through the locale option", () => {
    expect(
      formatFirestoreTimestampToReadableDate(new Date(2024, 0, 15), { locale: "fr" }),
    ).toBe("15 janvier 2024");
  });

  describe("with a timeZone", () => {
    const wire = { _seconds: SECONDS + 20 * 3600 };

    it("formats on the given zone's calendar", () => {
      expect(
        formatFirestoreTimestampToReadableDate(wire, {
          locale: "en-US",
          timeZone: "Asia/Tokyo",
        }),
      ).toBe("January 16, 2024");
      expect(
        formatFirestoreTimestampToReadableDate(wire, {
          locale: "en-US",
          timeZone: "UTC",
        }),
      ).toBe("January 15, 2024");
    });

    it("returns the fallback for an unknown zone instead of throwing", () => {
      expect(
        formatFirestoreTimestampToReadableDate(wire, {
          timeZone: "Not/AZone",
          fallback: "n/a",
        }),
      ).toBe("n/a");
    });
  });
});
