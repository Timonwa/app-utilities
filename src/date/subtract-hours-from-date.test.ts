import { describe, expect, it } from "vitest";
import { addHoursToDate, subtractHoursFromDate } from "./index.js";

describe("subtractHoursFromDate", () => {
  it("subtracts hours", () => {
    expect(subtractHoursFromDate(new Date(2024, 0, 15, 10), 2).getHours()).toBe(8);
  });

  it("rolls back over the day boundary", () => {
    const result = subtractHoursFromDate(new Date(2024, 0, 15, 1), 3);
    expect([result.getDate(), result.getHours()]).toEqual([14, 22]);
  });

  it("round-trips with addHoursToDate", () => {
    const input = new Date(2024, 0, 15, 10);
    expect(subtractHoursFromDate(addHoursToDate(input, 6), 6).getTime()).toBe(
      input.getTime(),
    );
  });

  it("subtracts elapsed hours across a DST spring-forward", () => {
    expect(
      subtractHoursFromDate(new Date("2024-03-10T08:00:00.000Z"), 2).toISOString(),
    ).toBe("2024-03-10T06:00:00.000Z");
  });

  it("returns an Invalid Date for null and undefined instead of reading the epoch", () => {
    expect(Number.isNaN(subtractHoursFromDate(null, 1).getTime())).toBe(true);
    expect(Number.isNaN(subtractHoursFromDate(undefined, 1).getTime())).toBe(true);
  });
});
