import { describe, expect, it } from "vitest";
import { formatDateToReadableDateTime } from "./index.js";

describe("formatDateToReadableDateTime", () => {
  it("includes the long date and the local time", () => {
    const formatted = formatDateToReadableDateTime(new Date(2024, 0, 15, 15, 30), {
      locale: "en-US",
    });
    expect(formatted).toContain("January 15, 2024");
    expect(formatted).toContain("3:30");
    expect(formatted).toContain("PM");
  });

  it("2-digit-pads the minutes", () => {
    expect(
      formatDateToReadableDateTime(new Date(2024, 0, 15, 9, 5), { locale: "en-US" }),
    ).toContain("9:05");
  });

  it("localises through the locale argument", () => {
    expect(
      formatDateToReadableDateTime(new Date(2024, 0, 15, 12), { locale: "fr" }),
    ).toContain("janvier");
  });

  it("returns an empty string for an invalid date, null; an invalid locale falls back to the runtime's", () => {
    expect(formatDateToReadableDateTime(new Date(Number.NaN), { locale: "en-US" })).toBe(
      "",
    );
    expect(formatDateToReadableDateTime(null, { locale: "en-US" })).toBe("");
    expect(formatDateToReadableDateTime(undefined, { locale: "en-US" })).toBe("");
    expect(formatDateToReadableDateTime(new Date(2024, 0, 15), { locale: "en_US" })).toBe(
      formatDateToReadableDateTime(new Date(2024, 0, 15)),
    );
  });

  it("matches its documented example", () => {
    expect(
      formatDateToReadableDateTime(new Date(2024, 0, 15, 15, 30), { locale: "en-US" }),
    ).toBe("January 15, 2024 at 3:30 PM");
  });

  it("shows the time in a timeZone when one is given", () => {
    expect(
      formatDateToReadableDateTime(new Date("2024-01-15T15:30:00Z"), {
        locale: "en-US",
        timeZone: "Africa/Lagos",
      }),
    ).toBe("January 15, 2024 at 4:30 PM");
    expect(
      formatDateToReadableDateTime(new Date(2024, 0, 15), {
        locale: "en-US",
        timeZone: "Mars/Olympus",
      }),
    ).toBe("");
  });
});
