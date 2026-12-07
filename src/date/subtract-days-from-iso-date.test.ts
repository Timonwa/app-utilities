import { describe, expect, it } from "vitest";
import { subtractDaysFromIsoDate } from "./index.js";

describe("subtractDaysFromIsoDate", () => {
  it("subtracts days and returns a full ISO string", () => {
    expect(subtractDaysFromIsoDate("2024-01-15T00:00:00.000Z", 5)).toBe(
      "2024-01-10T00:00:00.000Z",
    );
  });

  it("rolls back over the month boundary", () => {
    expect(subtractDaysFromIsoDate("2024-02-01T12:00:00.000Z", 2)).toBe(
      "2024-01-30T12:00:00.000Z",
    );
  });

  it("adds with a negative amount", () => {
    expect(subtractDaysFromIsoDate("2024-01-15T06:00:00.000Z", -5)).toBe(
      "2024-01-20T06:00:00.000Z",
    );
  });

  it("subtracts calendar days on a timeZone's wall clock across DST", () => {
    expect(
      subtractDaysFromIsoDate("2024-03-10T16:00:00.000Z", 1, {
        timeZone: "America/New_York",
      }),
    ).toBe("2024-03-09T17:00:00.000Z");
  });
});
