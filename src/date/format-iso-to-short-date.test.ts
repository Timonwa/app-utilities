import { describe, expect, it } from "vitest";
import { formatISOToShortDate } from "./index.js";

describe("formatISOToShortDate", () => {
  it("formats the numeric short date with a 2-digit year", () => {
    expect(formatISOToShortDate(new Date(2024, 0, 15, 12).toISOString(), "en-US")).toBe(
      "1/15/24",
    );
  });

  it("respects day-first locales", () => {
    expect(formatISOToShortDate(new Date(2024, 0, 15, 12).toISOString(), "en-GB")).toBe(
      "15/01/24",
    );
  });

  // A bare date used to be read as UTC midnight: Jan 14 anywhere west of UTC.
  it("shows a bare YYYY-MM-DD as that calendar day in every time zone", () => {
    expect(formatISOToShortDate("2024-01-15", "en-US")).toBe("1/15/24");
  });

  it("returns an empty string for null, non-ISO strings or an invalid locale", () => {
    expect(formatISOToShortDate(null)).toBe("");
    expect(formatISOToShortDate("Thu Jan 15 2024")).toBe("");
    expect(formatISOToShortDate("2024-02-31")).toBe("");
    expect(formatISOToShortDate("2024-01-15", "en_US")).toBe("");
  });

  it("formats basic, week, ordinal and year-month forms as their local day", () => {
    expect(formatISOToShortDate("20240115", "en-US")).toBe("1/15/24");
    expect(formatISOToShortDate("2024-W03-1", "en-US")).toBe("1/15/24");
    expect(formatISOToShortDate("2024-015", "en-US")).toBe("1/15/24");
    expect(formatISOToShortDate("2024-01", "en-US")).toBe("1/1/24");
  });
});
