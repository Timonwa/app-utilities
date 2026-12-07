import { describe, expect, it } from "vitest";
import { formatDateToShortDate } from "./index.js";

describe("formatDateToShortDate", () => {
  it("formats the numeric short date with a 2-digit year", () => {
    expect(formatDateToShortDate(new Date(2024, 0, 15), { locale: "en-US" })).toBe(
      "1/15/24",
    );
  });

  it("respects day-first locales", () => {
    expect(formatDateToShortDate(new Date(2024, 0, 15), { locale: "en-GB" })).toBe(
      "15/01/24",
    );
  });

  it("returns an empty string for an invalid date, null; an invalid locale falls back to the runtime's", () => {
    expect(formatDateToShortDate(new Date(Number.NaN), { locale: "en-US" })).toBe("");
    expect(formatDateToShortDate(null, { locale: "en-US" })).toBe("");
    expect(formatDateToShortDate(undefined, { locale: "en-US" })).toBe("");
    expect(formatDateToShortDate(new Date(2024, 0, 15), { locale: "en_US" })).toBe(
      formatDateToShortDate(new Date(2024, 0, 15)),
    );
  });

  it("shows the day in a timeZone when one is given", () => {
    expect(
      formatDateToShortDate(new Date("2024-01-15T23:30:00Z"), {
        locale: "en-US",
        timeZone: "Africa/Lagos",
      }),
    ).toBe("1/16/24");
  });
});
