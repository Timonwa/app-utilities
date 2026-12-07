import { describe, expect, it } from "vitest";
import { EVENING_UTC_SECONDS } from "./_test-helpers.js";
import { formatFirestoreTimestampToReadableDateTime } from "./index.js";

describe("formatFirestoreTimestampToReadableDateTime", () => {
  it("includes the long date and the time", () => {
    const formatted = formatFirestoreTimestampToReadableDateTime(
      new Date(2024, 0, 15, 15, 30),
      { locale: "en-US" },
    );
    expect(formatted).toContain("January 15, 2024");
    expect(formatted).toContain("3:30");
  });

  it("localises through the locale option", () => {
    expect(
      formatFirestoreTimestampToReadableDateTime(new Date(2024, 0, 15, 12), {
        locale: "fr",
      }),
    ).toContain("janvier");
  });

  it("returns the default fallback for unparseable input", () => {
    expect(formatFirestoreTimestampToReadableDateTime("junk")).toBe("—");
  });

  it("honours a custom fallback", () => {
    expect(formatFirestoreTimestampToReadableDateTime(null, { fallback: "n/a" })).toBe(
      "n/a",
    );
  });

  describe("with a timeZone", () => {
    const wire = { _seconds: EVENING_UTC_SECONDS };

    it("formats on the given zone's clock", () => {
      expect(
        formatFirestoreTimestampToReadableDateTime(wire, {
          locale: "en-US",
          timeZone: "Asia/Tokyo",
        }),
      ).toBe("January 16, 2024 at 5:00 AM");
      expect(
        formatFirestoreTimestampToReadableDateTime(wire, {
          locale: "en-US",
          timeZone: "UTC",
        }),
      ).toBe("January 15, 2024 at 8:00 PM");
    });

    it("returns the fallback for an unknown zone instead of throwing", () => {
      expect(
        formatFirestoreTimestampToReadableDateTime(wire, {
          timeZone: "Not/AZone",
          fallback: "n/a",
        }),
      ).toBe("n/a");
    });
  });
});
