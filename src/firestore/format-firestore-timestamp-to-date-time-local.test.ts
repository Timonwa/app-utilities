import { describe, expect, it } from "vitest";
import { INVALID_TIMESTAMP_INPUTS } from "./_test-helpers.js";
import { formatFirestoreTimestampToDateTimeLocal } from "./index.js";

describe("formatFirestoreTimestampToDateTimeLocal", () => {
  it("produces the local-time YYYY-MM-DDTHH:mm value datetime-local expects", () => {
    const local = new Date(2026, 8, 23, 10, 30); // constructed in local time on purpose
    expect(formatFirestoreTimestampToDateTimeLocal(local)).toBe("2026-09-23T10:30");
  });
  it("returns an empty string for anything unparseable", () => {
    expect(formatFirestoreTimestampToDateTimeLocal(null)).toBe("");
    expect(formatFirestoreTimestampToDateTimeLocal({})).toBe("");
  });

  it("accepts millis and pads single-digit components", () => {
    const local = new Date(2026, 0, 5, 9, 5);
    expect(formatFirestoreTimestampToDateTimeLocal(local.getTime())).toBe(
      "2026-01-05T09:05",
    );
  });

  // Without a zone the result depends on the runtime, so the server and browser disagreed.
  it("formats on the given time zone's wall clock, whatever the runtime zone", () => {
    const value = { _seconds: 1789459200 };
    expect(
      formatFirestoreTimestampToDateTimeLocal(value, { timeZone: "Africa/Lagos" }),
    ).toBe("2026-09-15T09:00");
    expect(
      formatFirestoreTimestampToDateTimeLocal(value, { timeZone: "America/New_York" }),
    ).toBe("2026-09-15T04:00");
    expect(formatFirestoreTimestampToDateTimeLocal(value, { timeZone: "UTC" })).toBe(
      "2026-09-15T08:00",
    );
  });

  it("returns an empty string for an unknown zone or an invalid timestamp", () => {
    expect(
      formatFirestoreTimestampToDateTimeLocal(
        { _seconds: 1789459200 },
        { timeZone: "Mars/Base" },
      ),
    ).toBe("");
    for (const value of INVALID_TIMESTAMP_INPUTS) {
      expect(formatFirestoreTimestampToDateTimeLocal(value)).toBe("");
      expect(formatFirestoreTimestampToDateTimeLocal(value, { timeZone: "UTC" })).toBe(
        "",
      );
    }
  });
});
