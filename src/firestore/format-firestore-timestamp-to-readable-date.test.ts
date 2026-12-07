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
  getTimeFromFirestoreTimestamp,
} from "./index.js";

describe("format family", () => {
  const wire = { _seconds: SECONDS, _nanoseconds: 0 };
  it("formats readable, short, iso, ordinal, and time from wire shapes", () => {
    expect(formatFirestoreTimestampToReadableDate(wire)).toContain("January");
    expect(formatFirestoreTimestampToReadableDateTime(wire)).toContain("2024");
    expect(formatFirestoreTimestampToShortDate(wire, { locale: "en-US" })).toContain(
      "24",
    );
    expect(formatFirestoreTimestampToIsoDate(new Date(2024, 0, 15))).toBe("2024-01-15");
    expect(formatFirestoreTimestampToOrdinalDate(wire)).toContain("Jan");
    expect(getTimeFromFirestoreTimestamp(new Date(2024, 0, 15, 15, 30, 45))).toBe(
      "15:30:45",
    );
  });
  it("every formatter degrades to its fallback instead of throwing", () => {
    expect(formatFirestoreTimestampToReadableDate("junk")).toBe("—");
    expect(formatFirestoreTimestampToRelative(null, { fallback: "n/a" })).toBe("n/a");
    expect(formatFirestoreTimestampToIsoDate(undefined, "never")).toBe("never");
    expect(getTimeFromFirestoreTimestamp({}, "--:--")).toBe("--:--");
  });

  // These used to parse to an Invalid Date and throw or print "NaN-NaN-NaN", "in NaNy".
  it("every formatter degrades to its fallback for out-of-range and non-finite input", () => {
    for (const value of INVALID_TIMESTAMP_INPUTS) {
      expect(formatFirestoreTimestampToReadableDate(value)).toBe("—");
      expect(formatFirestoreTimestampToReadableDateTime(value)).toBe("—");
      expect(formatFirestoreTimestampToShortDate(value, { locale: "en-US" })).toBe("—");
      expect(formatFirestoreTimestampToIsoDate(value)).toBe("—");
      expect(formatFirestoreTimestampToOrdinalDate(value)).toBe("—");
      expect(formatFirestoreTimestampToRelative(value, { locale: "en" })).toBe("—");
      expect(formatFirestoreTimestampToRelativeShort(value)).toBe("—");
      expect(getTimeFromFirestoreTimestamp(value)).toBe("—");
    }
  });

  it("degrades to the fallback for an invalid locale instead of throwing", () => {
    const options = { locale: "not a locale", fallback: "n/a" };
    expect(formatFirestoreTimestampToReadableDate(wire, options)).toBe("n/a");
    expect(formatFirestoreTimestampToReadableDateTime(wire, options)).toBe("n/a");
    expect(formatFirestoreTimestampToShortDate(wire, options)).toBe("n/a");
    expect(formatFirestoreTimestampToRelative(wire, options)).toBe("n/a");
  });

  it("localises through the locale option", () => {
    expect(
      formatFirestoreTimestampToReadableDate(new Date(2024, 0, 15), { locale: "fr" }),
    ).toBe("15 janvier 2024");
  });
});
