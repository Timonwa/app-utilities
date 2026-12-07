import { describe, expect, it } from "vitest";
import { formatISOToReadableDate } from "./index.js";

describe("formatISOToReadableDate", () => {
  it("formats the long local date", () => {
    expect(
      formatISOToReadableDate(new Date(2024, 0, 15, 12).toISOString(), "en-US"),
    ).toBe("January 15, 2024");
  });

  it("localises through the locale argument", () => {
    expect(formatISOToReadableDate(new Date(2024, 0, 15, 12).toISOString(), "fr")).toBe(
      "15 janvier 2024",
    );
  });

  it("shows a bare YYYY-MM-DD as that calendar day in every time zone", () => {
    expect(formatISOToReadableDate("2024-01-15")).toBe("January 15, 2024");
  });

  it("uses dateStyle instead of the long-date defaults rather than throwing", () => {
    expect(formatISOToReadableDate("2024-01-15", "en-US", { dateStyle: "full" })).toBe(
      "Monday, January 15, 2024",
    );
  });

  it("returns an empty string for null, non-ISO strings or an invalid locale", () => {
    expect(formatISOToReadableDate(null)).toBe("");
    expect(formatISOToReadableDate("junk")).toBe("");
    expect(formatISOToReadableDate("2024-01-15", "en_US")).toBe("");
  });
});
