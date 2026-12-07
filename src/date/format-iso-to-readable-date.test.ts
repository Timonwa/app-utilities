import { describe, expect, it } from "vitest";
import { formatIsoToReadableDate } from "./index.js";

describe("formatIsoToReadableDate", () => {
  it("formats the long local date", () => {
    expect(
      formatIsoToReadableDate(new Date(2024, 0, 15, 12).toISOString(), {
        locale: "en-US",
      }),
    ).toBe("January 15, 2024");
  });

  it("localises through the locale argument", () => {
    expect(
      formatIsoToReadableDate(new Date(2024, 0, 15, 12).toISOString(), { locale: "fr" }),
    ).toBe("15 janvier 2024");
  });

  it("shows a bare YYYY-MM-DD as that calendar day in every time zone", () => {
    expect(formatIsoToReadableDate("2024-01-15", { locale: "en-US" })).toBe(
      "January 15, 2024",
    );
  });

  it("uses dateStyle instead of the long-date defaults rather than throwing", () => {
    expect(
      formatIsoToReadableDate("2024-01-15", { locale: "en-US", dateStyle: "full" }),
    ).toBe("Monday, January 15, 2024");
  });

  it("returns an empty string for null, non-ISO strings; an invalid locale falls back to the runtime's", () => {
    expect(formatIsoToReadableDate(null)).toBe("");
    expect(formatIsoToReadableDate("junk")).toBe("");
    expect(formatIsoToReadableDate("2024-01-15", { locale: "en_US" })).toBe(
      formatIsoToReadableDate("2024-01-15"),
    );
  });

  // The local-midnight instant used to be shown in the zone: Jan 14 in Los Angeles.
  it("reads a bare date in options.timeZone, so it shows that calendar day", () => {
    expect(
      formatIsoToReadableDate("2024-01-15", {
        locale: "en-US",
        timeZone: "America/Los_Angeles",
      }),
    ).toBe("January 15, 2024");
  });

  // Used to default to "en-US" while the Date version used the runtime's locale.
  it("defaults the locale to the runtime's", () => {
    const options = { year: "numeric", month: "long", day: "numeric" } as const;
    expect(formatIsoToReadableDate("2024-01-15")).toBe(
      new Intl.DateTimeFormat(undefined, options).format(new Date(2024, 0, 15)),
    );
  });
});
