import { describe, expect, it } from "vitest";
import { subtractHoursFromIsoDate } from "./index.js";

describe("subtractHoursFromIsoDate", () => {
  it("subtracts hours and returns a full ISO string", () => {
    expect(subtractHoursFromIsoDate("2024-01-15T10:00:00.000Z", 2)).toBe(
      "2024-01-15T08:00:00.000Z",
    );
  });

  it("rolls back over the day boundary", () => {
    expect(subtractHoursFromIsoDate("2024-01-15T01:00:00.000Z", 3)).toBe(
      "2024-01-14T22:00:00.000Z",
    );
  });

  it("adds with a negative amount", () => {
    expect(subtractHoursFromIsoDate("2024-01-15T10:00:00.000Z", -2)).toBe(
      "2024-01-15T12:00:00.000Z",
    );
  });

  it("subtracts elapsed hours across a DST spring-forward", () => {
    expect(subtractHoursFromIsoDate("2024-03-10T08:00:00.000Z", 2)).toBe(
      "2024-03-10T06:00:00.000Z",
    );
  });
});
