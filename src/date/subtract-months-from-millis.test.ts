import { describe, expect, it } from "vitest";
import { addMonthsToMillis, subtractMonthsFromMillis } from "./index.js";

describe("subtractMonthsFromMillis", () => {
  it("moves back by calendar months", () => {
    const mar15 = new Date(2024, 2, 15, 12).getTime();
    expect(new Date(subtractMonthsFromMillis(mar15, 2)).getMonth()).toBe(0);
  });

  it("round-trips with addMonthsToMillis for mid-month dates", () => {
    const jan15 = new Date(2024, 0, 15, 12).getTime();
    expect(subtractMonthsFromMillis(addMonthsToMillis(jan15, 3), 3)).toBe(jan15);
  });

  it("gives the same instant on every runtime when a timeZone is passed", () => {
    expect(
      subtractMonthsFromMillis(Date.UTC(2024, 2, 31, 3), 1, { timeZone: "UTC" }),
    ).toBe(Date.UTC(2024, 1, 29, 3));
  });

  it("returns NaN for null and undefined instead of reading the epoch", () => {
    expect(subtractMonthsFromMillis(null, 1)).toBeNaN();
    expect(subtractMonthsFromMillis(undefined, 1)).toBeNaN();
  });
});
