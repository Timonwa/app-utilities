import { describe, expect, it } from "vitest";
import { subtractMonthsFromISODate } from "./index.js";

describe("subtractMonthsFromISODate", () => {
  it("moves back by calendar months", () => {
    const input = new Date(2024, 2, 15, 12).toISOString();
    const result = new Date(subtractMonthsFromISODate(input, 2));
    expect([result.getMonth(), result.getDate()]).toEqual([0, 15]);
  });

  it("clamps to the last day of a shorter target month", () => {
    const input = new Date(2024, 2, 31, 12).toISOString();
    const result = new Date(subtractMonthsFromISODate(input, 1));
    expect([result.getMonth(), result.getDate()]).toEqual([1, 29]);
  });

  it("adds with a negative amount", () => {
    const input = new Date(2024, 0, 15, 12).toISOString();
    expect(new Date(subtractMonthsFromISODate(input, -1)).getMonth()).toBe(1);
  });

  it("gives the same instant on every runtime when a timeZone is passed", () => {
    expect(
      subtractMonthsFromISODate("2024-03-31T03:00:00.000Z", 1, { timeZone: "UTC" }),
    ).toBe("2024-02-29T03:00:00.000Z");
    expect(
      subtractMonthsFromISODate("2024-01-15T12:00:00.000Z", 2, { timeZone: "UTC" }),
    ).toBe("2023-11-15T12:00:00.000Z");
  });

  it("returns an empty string for an unknown zone", () => {
    expect(
      subtractMonthsFromISODate("2024-03-31T03:00:00.000Z", 1, { timeZone: "Nowhere" }),
    ).toBe("");
  });
});
