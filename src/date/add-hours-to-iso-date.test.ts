import { describe, expect, it } from "vitest";
import { addHoursToIsoDate } from "./index.js";

describe("addHoursToIsoDate", () => {
  it("adds hours and returns a full ISO string", () => {
    expect(addHoursToIsoDate("2024-01-15T10:00:00.000Z", 3)).toBe(
      "2024-01-15T13:00:00.000Z",
    );
  });

  it("rolls over the day boundary", () => {
    expect(addHoursToIsoDate("2024-01-15T23:00:00.000Z", 2)).toBe(
      "2024-01-16T01:00:00.000Z",
    );
  });

  it("subtracts with a negative amount and is a no-op at zero", () => {
    expect(addHoursToIsoDate("2024-01-15T10:00:00.000Z", -3)).toBe(
      "2024-01-15T07:00:00.000Z",
    );
    expect(addHoursToIsoDate("2024-01-15T10:00:00.000Z", 0)).toBe(
      "2024-01-15T10:00:00.000Z",
    );
  });

  it("returns an empty string for null and non-ISO strings instead of throwing", () => {
    expect(addHoursToIsoDate(null, 1)).toBe("");
    expect(addHoursToIsoDate("junk", 1)).toBe("");
  });

  it("adds elapsed hours across a DST fall-back", () => {
    expect(addHoursToIsoDate("2024-11-03T04:30:00.000Z", 2)).toBe(
      "2024-11-03T06:30:00.000Z",
    );
  });
});
