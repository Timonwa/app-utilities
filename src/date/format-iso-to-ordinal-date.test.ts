import { describe, expect, it } from "vitest";
import { formatIsoToOrdinalDate } from "./index.js";

describe("formatIsoToOrdinalDate", () => {
  it("formats with the ordinal day suffix", () => {
    expect(formatIsoToOrdinalDate(new Date(2023, 5, 22, 12).toISOString())).toBe(
      "22nd Jun, 2023",
    );
  });

  it("uses st, rd, and the 11th-13th th exception", () => {
    expect(formatIsoToOrdinalDate(new Date(2023, 5, 1, 12).toISOString())).toBe(
      "1st Jun, 2023",
    );
    expect(formatIsoToOrdinalDate(new Date(2023, 5, 3, 12).toISOString())).toBe(
      "3rd Jun, 2023",
    );
    expect(formatIsoToOrdinalDate(new Date(2023, 5, 11, 12).toISOString())).toBe(
      "11th Jun, 2023",
    );
    expect(formatIsoToOrdinalDate(new Date(2023, 5, 13, 12).toISOString())).toBe(
      "13th Jun, 2023",
    );
  });

  it("uses th for the teens and regular days", () => {
    expect(formatIsoToOrdinalDate(new Date(2024, 0, 15, 12).toISOString())).toBe(
      "15th Jan, 2024",
    );
  });

  it("shows a bare YYYY-MM-DD as that calendar day in every time zone", () => {
    expect(formatIsoToOrdinalDate("2023-06-22")).toBe("22nd Jun, 2023");
  });

  it("returns an empty string for null and non-ISO strings, not NaNth", () => {
    expect(formatIsoToOrdinalDate(null)).toBe("");
    expect(formatIsoToOrdinalDate("junk")).toBe("");
    expect(formatIsoToOrdinalDate("2023-06-31")).toBe("");
  });

  it("shows the day in a timeZone and reads a bare date there", () => {
    expect(
      formatIsoToOrdinalDate("2023-06-22T23:30:00Z", { timeZone: "Africa/Lagos" }),
    ).toBe("23rd Jun, 2023");
    expect(
      formatIsoToOrdinalDate("2023-06-22", { timeZone: "America/Los_Angeles" }),
    ).toBe("22nd Jun, 2023");
    expect(
      formatIsoToOrdinalDate("2023-06-22T10:00:00Z", { timeZone: "Mars/Olympus" }),
    ).toBe("");
  });
  it("keeps the English ordinal for an English locale", () => {
    expect(formatIsoToOrdinalDate("2023-06-22", { locale: "en" })).toBe("22nd Jun, 2023");
    expect(formatIsoToOrdinalDate("2023-06-22", { locale: "en-GB" })).toBe(
      "22nd Jun, 2023",
    );
    expect(formatIsoToOrdinalDate("2023-06-22", null)).toBe("22nd Jun, 2023");
  });

  // Used to print "22nd Jun, 2023" whatever the locale.
  it("uses Intl's day, short month and year for any other locale", () => {
    const intl = (locale: string) =>
      new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(2023, 5, 22));
    expect(formatIsoToOrdinalDate("2023-06-22", { locale: "de" })).toBe(intl("de"));
    expect(formatIsoToOrdinalDate("2023-06-22", { locale: "fr" })).toBe(intl("fr"));
  });

  it("formats a non-English locale on the timeZone's calendar", () => {
    expect(
      formatIsoToOrdinalDate("2023-06-22T23:30:00Z", {
        locale: "de",
        timeZone: "Africa/Lagos",
      }),
    ).toBe(
      new Intl.DateTimeFormat("de", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(Date.UTC(2023, 5, 23))),
    );
    expect(
      formatIsoToOrdinalDate("2023-06-22T10:00:00Z", {
        locale: "de",
        timeZone: "Mars/Olympus",
      }),
    ).toBe("");
  });

  it("treats an invalid locale as the runtime's", () => {
    const runtimeLocale = new Intl.DateTimeFormat().resolvedOptions().locale;
    expect(formatIsoToOrdinalDate("2023-06-22", { locale: "xx-invalid!!" })).toBe(
      formatIsoToOrdinalDate("2023-06-22", { locale: runtimeLocale }),
    );
  });
});
