import { describe, expect, it } from "vitest";
import { addDaysToMillis, MILLIS_PER_DAY } from "./index.js";

describe("addDaysToMillis", () => {
  it("adds fixed 24-hour blocks", () => {
    expect(addDaysToMillis(1_705_276_800_000, 5)).toBe(
      1_705_276_800_000 + 5 * MILLIS_PER_DAY,
    );
  });

  it("subtracts with a negative amount and is a no-op at zero", () => {
    expect(addDaysToMillis(1_705_276_800_000, -1)).toBe(
      1_705_276_800_000 - MILLIS_PER_DAY,
    );
    expect(addDaysToMillis(1_705_276_800_000, 0)).toBe(1_705_276_800_000);
  });

  it("works from the epoch", () => {
    expect(addDaysToMillis(0, 1)).toBe(MILLIS_PER_DAY);
  });

  it("adds calendar days on a timeZone's wall clock, keeping the time of day", () => {
    expect(
      addDaysToMillis(Date.UTC(2024, 2, 9, 17), 1, { timeZone: "America/New_York" }),
    ).toBe(Date.UTC(2024, 2, 10, 16));
  });

  it("returns NaN for null, undefined and an unknown timeZone", () => {
    expect(addDaysToMillis(null, 1)).toBeNaN();
    expect(addDaysToMillis(undefined, 1, { timeZone: "UTC" })).toBeNaN();
    expect(addDaysToMillis(0, 1, { timeZone: "Mars/Olympus" })).toBeNaN();
  });

  it("adds a fraction as that share of 24 hours, with or without a timeZone", () => {
    expect(addDaysToMillis(0, 1.5)).toBe(1.5 * MILLIS_PER_DAY);
    // Whole days on New York's wall clock across spring-forward, then 12 elapsed hours.
    expect(
      addDaysToMillis(Date.UTC(2024, 2, 9, 17), 1.5, { timeZone: "America/New_York" }),
    ).toBe(Date.UTC(2024, 2, 11, 4));
  });
});
