import { describe, expect, it } from "vitest";
import { SECONDS } from "./_test-helpers.js";
import { formatFirestoreTimestampToTime } from "./index.js";

describe("formatFirestoreTimestampToTime", () => {
  it("returns the local HH:MM:SS", () => {
    expect(formatFirestoreTimestampToTime(new Date(2024, 0, 15, 15, 30, 45))).toBe(
      "15:30:45",
    );
  });

  it("zero-pads each segment", () => {
    expect(formatFirestoreTimestampToTime(new Date(2024, 0, 15, 5, 3, 7))).toBe(
      "05:03:07",
    );
  });

  it("returns the default fallback for unparseable input", () => {
    expect(formatFirestoreTimestampToTime({})).toBe("—");
    expect(formatFirestoreTimestampToTime("junk")).toBe("—");
  });

  it("honours a custom fallback", () => {
    expect(formatFirestoreTimestampToTime(null, { fallback: "--:--" })).toBe("--:--");
  });

  describe("with a timeZone", () => {
    it("returns the time on the given zone's 24-hour clock", () => {
      const wire = { _seconds: SECONDS + 15 * 3600 + 30 * 60 + 45 };
      expect(formatFirestoreTimestampToTime(wire, { timeZone: "UTC" })).toBe("15:30:45");
      expect(formatFirestoreTimestampToTime(wire, { timeZone: "Asia/Tokyo" })).toBe(
        "00:30:45",
      );
      expect(formatFirestoreTimestampToTime(wire, { timeZone: "Asia/Kolkata" })).toBe(
        "21:00:45",
      );
    });

    it("takes the fallback from options and returns it for an unknown zone", () => {
      expect(formatFirestoreTimestampToTime(null, { fallback: "--:--" })).toBe("--:--");
      expect(
        formatFirestoreTimestampToTime({ _seconds: SECONDS }, { timeZone: "Not/AZone" }),
      ).toBe("—");
    });
  });
});
