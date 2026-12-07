import { describe, expect, it } from "vitest";
import { addDaysToIsoDate } from "./index.js";

describe("addDaysToIsoDate", () => {
  it("adds days and returns a full ISO string", () => {
    expect(addDaysToIsoDate("2024-01-15T00:00:00.000Z", 5)).toBe(
      "2024-01-20T00:00:00.000Z",
    );
  });

  it("preserves the time-of-day portion", () => {
    expect(addDaysToIsoDate("2024-01-15T10:30:45.123Z", 1)).toBe(
      "2024-01-16T10:30:45.123Z",
    );
  });

  it("subtracts with a negative amount and is a no-op at zero", () => {
    expect(addDaysToIsoDate("2024-01-15T06:00:00.000Z", -5)).toBe(
      "2024-01-10T06:00:00.000Z",
    );
    expect(addDaysToIsoDate("2024-01-15T06:00:00.000Z", 0)).toBe(
      "2024-01-15T06:00:00.000Z",
    );
  });

  it("rolls over month boundaries", () => {
    expect(addDaysToIsoDate("2024-01-30T12:00:00.000Z", 3)).toBe(
      "2024-02-02T12:00:00.000Z",
    );
  });

  it("starts a bare YYYY-MM-DD from local midnight", () => {
    expect(addDaysToIsoDate("2024-01-15", 5)).toBe(new Date(2024, 0, 20).toISOString());
  });

  it("returns an empty string for null and non-ISO strings instead of throwing", () => {
    expect(addDaysToIsoDate(null, 1)).toBe("");
    expect(addDaysToIsoDate("junk", 1)).toBe("");
    expect(addDaysToIsoDate("1", 1)).toBe("");
  });

  it("returns an empty string when the result leaves a Date's range", () => {
    expect(addDaysToIsoDate("2024-01-15T00:00:00.000Z", 1e9)).toBe("");
  });

  // Noon in New York the day before spring-forward stays noon, on every runtime.
  it("adds calendar days on a timeZone's wall clock across DST", () => {
    expect(
      addDaysToIsoDate("2024-03-09T17:00:00.000Z", 1, { timeZone: "America/New_York" }),
    ).toBe("2024-03-10T16:00:00.000Z");
  });

  it("reads a string with no offset in the timeZone", () => {
    expect(addDaysToIsoDate("2024-03-10", 1, { timeZone: "Asia/Tokyo" })).toBe(
      "2024-03-10T15:00:00.000Z",
    );
  });

  it("returns an empty string for an unknown timeZone", () => {
    expect(
      addDaysToIsoDate("2024-03-10T00:00:00Z", 1, { timeZone: "Mars/Olympus" }),
    ).toBe("");
  });

  // Fractions used to be dropped here but counted by addDaysToMillis.
  it("adds a fraction as that share of 24 hours after the whole days", () => {
    expect(addDaysToIsoDate("2024-01-15T06:00:00.000Z", 1.5)).toBe(
      "2024-01-16T18:00:00.000Z",
    );
    expect(
      addDaysToIsoDate("2024-01-15T06:00:00.000Z", 1.5, { timeZone: "Africa/Lagos" }),
    ).toBe("2024-01-16T18:00:00.000Z");
  });
});
