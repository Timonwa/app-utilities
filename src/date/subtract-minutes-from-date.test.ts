import { describe, expect, it } from "vitest";
import { addMinutesToDate, subtractMinutesFromDate } from "./index.js";

describe("subtractMinutesFromDate", () => {
  it("subtracts minutes", () => {
    expect(subtractMinutesFromDate(new Date(2024, 0, 15, 10, 30), 30).getMinutes()).toBe(
      0,
    );
  });

  it("rolls back over the hour boundary", () => {
    const result = subtractMinutesFromDate(new Date(2024, 0, 15, 10, 10), 20);
    expect([result.getHours(), result.getMinutes()]).toEqual([9, 50]);
  });

  it("round-trips with addMinutesToDate", () => {
    const input = new Date(2024, 0, 15, 10, 0);
    expect(subtractMinutesFromDate(addMinutesToDate(input, 45), 45).getTime()).toBe(
      input.getTime(),
    );
  });

  it("subtracts elapsed minutes across a DST spring-forward", () => {
    expect(
      subtractMinutesFromDate(new Date("2024-03-10T08:00:00.000Z"), 120).toISOString(),
    ).toBe("2024-03-10T06:00:00.000Z");
  });

  it("returns an Invalid Date for null and undefined instead of reading the epoch", () => {
    expect(Number.isNaN(subtractMinutesFromDate(null, 1).getTime())).toBe(true);
    expect(Number.isNaN(subtractMinutesFromDate(undefined, 1).getTime())).toBe(true);
  });
});
