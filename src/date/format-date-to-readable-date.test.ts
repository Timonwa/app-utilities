import { describe, expect, it } from "vitest";
import { formatDateToReadableDate } from "./index.js";

describe("formatDateToReadableDate", () => {
  it("formats the long local date", () => {
    expect(formatDateToReadableDate(new Date(2024, 0, 15), "en-US")).toBe(
      "January 15, 2024",
    );
  });

  it("localises through the locale argument", () => {
    expect(formatDateToReadableDate(new Date(2024, 0, 15), "fr")).toBe("15 janvier 2024");
  });

  it("merges extra Intl options over the defaults", () => {
    expect(
      formatDateToReadableDate(new Date(2024, 0, 15), "en-US", { month: "short" }),
    ).toBe("Jan 15, 2024");
  });

  it("returns an empty string for an invalid date, null or an invalid locale", () => {
    expect(formatDateToReadableDate(new Date(Number.NaN), "en-US")).toBe("");
    expect(formatDateToReadableDate(null, "en-US")).toBe("");
    expect(formatDateToReadableDate(undefined, "en-US")).toBe("");
    expect(formatDateToReadableDate(new Date(2024, 0, 15), "en_US")).toBe("");
  });

  it("uses dateStyle instead of the long-date defaults rather than throwing", () => {
    expect(
      formatDateToReadableDate(new Date(2024, 0, 15), "en-US", { dateStyle: "full" }),
    ).toBe("Monday, January 15, 2024");
    expect(
      formatDateToReadableDate(new Date(2024, 0, 15, 15, 30), "en-US", {
        timeStyle: "short",
      }),
    ).toBe("3:30 PM");
  });
});
