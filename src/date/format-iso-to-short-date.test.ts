import { describe, expect, it } from "vitest";
import { formatIsoToShortDate } from "./index.js";

describe("formatIsoToShortDate", () => {
  it("formats the numeric short date with a 2-digit year", () => {
    expect(
      formatIsoToShortDate(new Date(2024, 0, 15, 12).toISOString(), { locale: "en-US" }),
    ).toBe("1/15/24");
  });

  it("respects day-first locales", () => {
    expect(
      formatIsoToShortDate(new Date(2024, 0, 15, 12).toISOString(), { locale: "en-GB" }),
    ).toBe("15/01/24");
  });

  // A bare date used to be read as UTC midnight: Jan 14 anywhere west of UTC.
  it("shows a bare YYYY-MM-DD as that calendar day in every time zone", () => {
    expect(formatIsoToShortDate("2024-01-15", { locale: "en-US" })).toBe("1/15/24");
  });

  it("returns an empty string for null, non-ISO strings; an invalid locale falls back to the runtime's", () => {
    expect(formatIsoToShortDate(null)).toBe("");
    expect(formatIsoToShortDate("Thu Jan 15 2024")).toBe("");
    expect(formatIsoToShortDate("2024-02-31")).toBe("");
    expect(formatIsoToShortDate("2024-01-15", { locale: "en_US" })).toBe(
      formatIsoToShortDate("2024-01-15"),
    );
  });

  it("formats basic, week, ordinal and year-month forms as their local day", () => {
    expect(formatIsoToShortDate("20240115", { locale: "en-US" })).toBe("1/15/24");
    expect(formatIsoToShortDate("2024-W03-1", { locale: "en-US" })).toBe("1/15/24");
    expect(formatIsoToShortDate("2024-015", { locale: "en-US" })).toBe("1/15/24");
    expect(formatIsoToShortDate("2024-01", { locale: "en-US" })).toBe("1/1/24");
  });

  it("shows the day in a timeZone and reads a bare date there", () => {
    expect(
      formatIsoToShortDate("2024-01-15T23:30:00Z", {
        locale: "en-US",
        timeZone: "Africa/Lagos",
      }),
    ).toBe("1/16/24");
    expect(
      formatIsoToShortDate("2024-01-15", {
        locale: "en-US",
        timeZone: "America/Los_Angeles",
      }),
    ).toBe("1/15/24");
  });

  // Used to default to "en-US" while the Date version used the runtime's locale.
  it("defaults the locale to the runtime's", () => {
    const options = { year: "2-digit", month: "numeric", day: "numeric" } as const;
    expect(formatIsoToShortDate("2024-01-15")).toBe(
      new Intl.DateTimeFormat(undefined, options).format(new Date(2024, 0, 15)),
    );
  });
});
