import { describe, expect, it } from "vitest";
import { addYearsToMillis, subtractYearsFromMillis } from "./index.js";

describe("subtractYearsFromMillis", () => {
  it("moves back by calendar years", () => {
    const jan15 = new Date(2024, 0, 15, 12).getTime();
    expect(new Date(subtractYearsFromMillis(jan15, 2)).getFullYear()).toBe(2022);
  });

  it("clamps Feb 29 to Feb 28 in a non-leap target year", () => {
    const leapDay = new Date(2024, 1, 29, 12).getTime();
    const result = new Date(subtractYearsFromMillis(leapDay, 1));
    expect([result.getMonth(), result.getDate()]).toEqual([1, 28]);
  });

  it("round-trips with addYearsToMillis for mid-month dates", () => {
    const jan15 = new Date(2024, 0, 15, 12).getTime();
    expect(subtractYearsFromMillis(addYearsToMillis(jan15, 5), 5)).toBe(jan15);
  });

  it("gives the same instant on every runtime when a timeZone is passed", () => {
    expect(
      subtractYearsFromMillis(Date.UTC(2024, 1, 29, 2), 1, { timeZone: "UTC" }),
    ).toBe(Date.UTC(2023, 1, 28, 2));
  });

  it("returns NaN for null and undefined instead of reading the epoch", () => {
    expect(subtractYearsFromMillis(null, 1)).toBeNaN();
    expect(subtractYearsFromMillis(undefined, 1)).toBeNaN();
  });
});
