import { describe, expect, it } from "vitest";
import { formatIsoToReadableDateTime } from "./index.js";

describe("formatIsoToReadableDateTime", () => {
  it("includes the long local date and time", () => {
    const iso = new Date(2024, 0, 15, 10, 30).toISOString();
    const formatted = formatIsoToReadableDateTime(iso, { locale: "en-US" });
    expect(formatted).toContain("January 15, 2024");
    expect(formatted).toContain("10:30");
  });

  it("localises through the locale argument", () => {
    const iso = new Date(2024, 0, 15, 12).toISOString();
    expect(formatIsoToReadableDateTime(iso, { locale: "fr" })).toContain("janvier");
  });

  it("matches its documented example in every time zone", () => {
    expect(formatIsoToReadableDateTime("2024-01-15T10:30:00", { locale: "en-US" })).toBe(
      "January 15, 2024 at 10:30 AM",
    );
  });

  it("reads a bare YYYY-MM-DD as local midnight", () => {
    expect(formatIsoToReadableDateTime("2024-01-15", { locale: "en-US" })).toBe(
      "January 15, 2024 at 12:00 AM",
    );
  });

  it("returns an empty string for null, non-ISO strings; an invalid locale falls back to the runtime's", () => {
    expect(formatIsoToReadableDateTime(null)).toBe("");
    expect(formatIsoToReadableDateTime("Mon, 15 Jan 2024 10:30:00 GMT")).toBe("");
    expect(formatIsoToReadableDateTime("2024-01-15T10:30:00", { locale: "en_US" })).toBe(
      formatIsoToReadableDateTime("2024-01-15T10:30:00"),
    );
  });

  it("shows the time in a timeZone and reads a string with no offset there", () => {
    expect(
      formatIsoToReadableDateTime("2024-01-15T15:30:00Z", {
        locale: "en-US",
        timeZone: "Africa/Lagos",
      }),
    ).toBe("January 15, 2024 at 4:30 PM");
    expect(
      formatIsoToReadableDateTime("2024-01-15T10:30:00", {
        locale: "en-US",
        timeZone: "Asia/Tokyo",
      }),
    ).toBe("January 15, 2024 at 10:30 AM");
  });

  // Used to default to "en-US" while the Date version used the runtime's locale.
  it("defaults the locale to the runtime's", () => {
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    } as const;
    expect(formatIsoToReadableDateTime("2024-01-15T15:30")).toBe(
      new Intl.DateTimeFormat(undefined, options).format(new Date(2024, 0, 15, 15, 30)),
    );
  });
});
