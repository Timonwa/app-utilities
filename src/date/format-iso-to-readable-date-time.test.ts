import { describe, expect, it } from "vitest";
import { formatISOToReadableDateTime } from "./index.js";

describe("formatISOToReadableDateTime", () => {
  it("includes the long local date and time", () => {
    const iso = new Date(2024, 0, 15, 10, 30).toISOString();
    const formatted = formatISOToReadableDateTime(iso, "en-US");
    expect(formatted).toContain("January 15, 2024");
    expect(formatted).toContain("10:30");
  });

  it("localises through the locale argument", () => {
    const iso = new Date(2024, 0, 15, 12).toISOString();
    expect(formatISOToReadableDateTime(iso, "fr")).toContain("janvier");
  });

  it("matches its documented example in every time zone", () => {
    expect(formatISOToReadableDateTime("2024-01-15T10:30:00")).toBe(
      "January 15, 2024 at 10:30 AM",
    );
  });

  it("reads a bare YYYY-MM-DD as local midnight", () => {
    expect(formatISOToReadableDateTime("2024-01-15")).toBe(
      "January 15, 2024 at 12:00 AM",
    );
  });

  it("returns an empty string for null, non-ISO strings or an invalid locale", () => {
    expect(formatISOToReadableDateTime(null)).toBe("");
    expect(formatISOToReadableDateTime("Mon, 15 Jan 2024 10:30:00 GMT")).toBe("");
    expect(formatISOToReadableDateTime("2024-01-15T10:30:00", "en_US")).toBe("");
  });
});
