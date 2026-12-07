import { describe, expect, it } from "vitest";
import { EVENING_UTC_SECONDS, SECONDS } from "./_test-helpers.js";
import { formatFirestoreTimestampToOrdinalDate } from "./index.js";

describe("formatFirestoreTimestampToOrdinalDate", () => {
  it("formats with the ordinal day suffix", () => {
    const local = new Date(2024, 0, 15, 12, 0);
    expect(formatFirestoreTimestampToOrdinalDate(local)).toBe("15th Jan, 2024");
  });

  it("uses st, nd, and rd where they apply", () => {
    expect(formatFirestoreTimestampToOrdinalDate(new Date(2023, 5, 22, 12))).toBe(
      "22nd Jun, 2023",
    );
    expect(formatFirestoreTimestampToOrdinalDate(new Date(2023, 5, 1, 12))).toBe(
      "1st Jun, 2023",
    );
    expect(formatFirestoreTimestampToOrdinalDate(new Date(2023, 5, 3, 12))).toBe(
      "3rd Jun, 2023",
    );
  });

  it("returns the fallback for unparseable input", () => {
    expect(formatFirestoreTimestampToOrdinalDate("junk")).toBe("—");
    expect(formatFirestoreTimestampToOrdinalDate(null, { fallback: "n/a" })).toBe("n/a");
  });

  describe("with a timeZone", () => {
    const wire = { _seconds: EVENING_UTC_SECONDS };

    it("uses the calendar of the given zone", () => {
      expect(
        formatFirestoreTimestampToOrdinalDate(wire, { timeZone: "Asia/Tokyo" }),
      ).toBe("16th Jan, 2024");
      expect(formatFirestoreTimestampToOrdinalDate(wire, { timeZone: "UTC" })).toBe(
        "15th Jan, 2024",
      );
    });

    it("takes the fallback from options and returns it for an unknown zone", () => {
      expect(formatFirestoreTimestampToOrdinalDate("junk", { fallback: "n/a" })).toBe(
        "n/a",
      );
      expect(formatFirestoreTimestampToOrdinalDate(wire, { timeZone: "Not/AZone" })).toBe(
        "—",
      );
    });

    it("keeps the ordinal suffix rules for 11th to 13th", () => {
      const eleventh = { _seconds: SECONDS - 4 * 86_400 };
      expect(formatFirestoreTimestampToOrdinalDate(eleventh, { timeZone: "UTC" })).toBe(
        "11th Jan, 2024",
      );
    });
  });

  it("keeps the ordinal for an English locale and uses Intl's date for any other", () => {
    const wire = { _seconds: EVENING_UTC_SECONDS };
    expect(
      formatFirestoreTimestampToOrdinalDate(wire, { locale: "en-GB", timeZone: "UTC" }),
    ).toBe("15th Jan, 2024");
    expect(
      formatFirestoreTimestampToOrdinalDate(wire, {
        locale: "de",
        timeZone: "Asia/Tokyo",
      }),
    ).toBe(
      new Intl.DateTimeFormat("de", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(2024, 0, 16)),
    );
    expect(formatFirestoreTimestampToOrdinalDate(new Date(2023, 5, 22, 12), null)).toBe(
      "22nd Jun, 2023",
    );
  });
});
