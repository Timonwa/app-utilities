import { describe, expect, it } from "vitest";
import { addYearsToIsoDate } from "./index.js";

describe("addYearsToIsoDate", () => {
  it("adds calendar years", () => {
    const input = new Date(2024, 0, 15, 12).toISOString();
    const result = new Date(addYearsToIsoDate(input, 1));
    expect([result.getFullYear(), result.getMonth(), result.getDate()]).toEqual([
      2025, 0, 15,
    ]);
  });

  it("clamps Feb 29 to Feb 28 in a non-leap target year", () => {
    const leapDay = new Date(2024, 1, 29, 12).toISOString();
    const result = new Date(addYearsToIsoDate(leapDay, 1));
    expect([result.getFullYear(), result.getMonth(), result.getDate()]).toEqual([
      2025, 1, 28,
    ]);
  });

  it("subtracts with a negative amount", () => {
    const input = new Date(2024, 0, 15, 12).toISOString();
    expect(new Date(addYearsToIsoDate(input, -4)).getFullYear()).toBe(2020);
  });

  // Without a zone, Feb 29 02:00 UTC is Feb 28 in New York and landed on Mar 1 there.
  it("gives the same instant on every runtime when a timeZone is passed", () => {
    expect(addYearsToIsoDate("2024-02-29T02:00:00.000Z", 1, { timeZone: "UTC" })).toBe(
      "2025-02-28T02:00:00.000Z",
    );
    expect(
      addYearsToIsoDate("2024-02-29T02:00:00.000Z", 1, { timeZone: "America/New_York" }),
    ).toBe("2025-03-01T02:00:00.000Z");
  });

  it("returns an empty string for an unknown zone or a non-ISO string", () => {
    expect(
      addYearsToIsoDate("2024-02-29T02:00:00.000Z", 1, { timeZone: "Nowhere" }),
    ).toBe("");
    expect(addYearsToIsoDate("1", 1)).toBe("");
  });
});
