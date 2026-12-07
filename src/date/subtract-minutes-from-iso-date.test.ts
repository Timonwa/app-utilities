import { describe, expect, it } from "vitest";
import { subtractMinutesFromIsoDate } from "./index.js";

describe("subtractMinutesFromIsoDate", () => {
  it("subtracts minutes and returns a full ISO string", () => {
    expect(subtractMinutesFromIsoDate("2024-01-15T10:30:00.000Z", 30)).toBe(
      "2024-01-15T10:00:00.000Z",
    );
  });

  it("rolls back over the hour boundary", () => {
    expect(subtractMinutesFromIsoDate("2024-01-15T10:10:00.000Z", 20)).toBe(
      "2024-01-15T09:50:00.000Z",
    );
  });

  it("adds with a negative amount", () => {
    expect(subtractMinutesFromIsoDate("2024-01-15T10:00:00.000Z", -30)).toBe(
      "2024-01-15T10:30:00.000Z",
    );
  });

  it("subtracts elapsed minutes across a DST spring-forward", () => {
    expect(subtractMinutesFromIsoDate("2024-03-10T08:00:00.000Z", 120)).toBe(
      "2024-03-10T06:00:00.000Z",
    );
  });
});
