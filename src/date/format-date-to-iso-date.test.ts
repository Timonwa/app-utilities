import { describe, expect, it } from "vitest";
import { formatDateToIsoDate } from "./index.js";

describe("local calendar dates, never UTC-shifted", () => {
  // toISOString() converts to UTC first — near midnight that is a different day.
  it("formats the LOCAL date", () => {
    expect(formatDateToIsoDate(new Date(2024, 0, 15, 0, 30))).toBe("2024-01-15");
  });

  it("zero-pads single-digit months and days", () => {
    expect(formatDateToIsoDate(new Date(2024, 8, 5))).toBe("2024-09-05");
  });

  it("stays on the local day right up to midnight", () => {
    expect(formatDateToIsoDate(new Date(2024, 0, 15, 23, 59, 59))).toBe("2024-01-15");
  });

  it("returns an empty string for an invalid date or null, not NaN-NaN-NaN", () => {
    expect(formatDateToIsoDate(new Date(Number.NaN))).toBe("");
    expect(formatDateToIsoDate(null)).toBe("");
    expect(formatDateToIsoDate(undefined)).toBe("");
  });

  it("pads years below 1000 to four digits", () => {
    const year99 = new Date(2000, 0, 1);
    year99.setFullYear(99);
    expect(formatDateToIsoDate(year99)).toBe("0099-01-01");
  });
});

describe("with a timeZone", () => {
  it("returns that zone's calendar date, not the runtime's", () => {
    const lateUtc = new Date("2026-03-08T23:30:00Z");
    expect(formatDateToIsoDate(lateUtc, { timeZone: "Africa/Lagos" })).toBe("2026-03-09");
    expect(formatDateToIsoDate(lateUtc, { timeZone: "America/New_York" })).toBe(
      "2026-03-08",
    );
    expect(formatDateToIsoDate(lateUtc, { timeZone: "UTC" })).toBe("2026-03-08");
  });

  it("degrades to an empty string for an invalid date or unknown zone", () => {
    expect(formatDateToIsoDate(new Date(""), { timeZone: "UTC" })).toBe("");
    expect(formatDateToIsoDate(new Date(), { timeZone: "Mars/Olympus" })).toBe("");
  });

  it("keeps the local behaviour when the option is absent", () => {
    expect(formatDateToIsoDate(new Date(2024, 0, 15), {})).toBe("2024-01-15");
  });
});
