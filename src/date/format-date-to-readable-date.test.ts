import { describe, expect, it } from "vitest";
import { formatDateToReadableDate } from "./index.js";

describe("formatDateToReadableDate", () => {
  it("formats the long local date", () => {
    expect(formatDateToReadableDate(new Date(2024, 0, 15), { locale: "en-US" })).toBe(
      "January 15, 2024",
    );
  });

  it("localises through the locale argument", () => {
    expect(formatDateToReadableDate(new Date(2024, 0, 15), { locale: "fr" })).toBe(
      "15 janvier 2024",
    );
  });

  it("merges extra Intl options over the defaults", () => {
    expect(
      formatDateToReadableDate(new Date(2024, 0, 15), {
        locale: "en-US",
        month: "short",
      }),
    ).toBe("Jan 15, 2024");
  });

  it("returns an empty string for an invalid date, null; an invalid locale falls back to the runtime's", () => {
    expect(formatDateToReadableDate(new Date(Number.NaN), { locale: "en-US" })).toBe("");
    expect(formatDateToReadableDate(null, { locale: "en-US" })).toBe("");
    expect(formatDateToReadableDate(undefined, { locale: "en-US" })).toBe("");
    expect(formatDateToReadableDate(new Date(2024, 0, 15), { locale: "en_US" })).toBe(
      formatDateToReadableDate(new Date(2024, 0, 15)),
    );
  });

  it("uses dateStyle instead of the long-date defaults rather than throwing", () => {
    expect(
      formatDateToReadableDate(new Date(2024, 0, 15), {
        locale: "en-US",
        dateStyle: "full",
      }),
    ).toBe("Monday, January 15, 2024");
    expect(
      formatDateToReadableDate(new Date(2024, 0, 15, 15, 30), {
        locale: "en-US",
        timeStyle: "short",
      }),
    ).toBe("3:30 PM");
  });

  it("takes a timeZone through its Intl options", () => {
    expect(
      formatDateToReadableDate(new Date("2024-01-15T23:30:00Z"), {
        locale: "en-US",
        timeZone: "Africa/Lagos",
      }),
    ).toBe("January 16, 2024");
  });
});
