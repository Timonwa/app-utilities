import { describe, expect, it } from "vitest";
import { getMillisDifference, MILLIS_PER_DAY, MILLIS_PER_HOUR } from "./index.js";

describe("getMillisDifference", () => {
  it("defaults to raw milliseconds", () => {
    expect(getMillisDifference(1000, 4500)).toBe(3500);
  });

  it("is absolute regardless of argument order", () => {
    expect(getMillisDifference(4500, 1000)).toBe(3500);
  });

  it("converts to each named unit, flooring partials", () => {
    expect(getMillisDifference(0, 1999, { unit: "seconds" })).toBe(1);
    expect(getMillisDifference(0, 119_000, { unit: "minutes" })).toBe(1);
    expect(getMillisDifference(0, 2.5 * MILLIS_PER_HOUR, { unit: "hours" })).toBe(2);
    expect(getMillisDifference(0, 5 * MILLIS_PER_DAY, { unit: "days" })).toBe(5);
  });

  it("returns zero for identical timestamps", () => {
    expect(getMillisDifference(42, 42, { unit: "days" })).toBe(0);
  });

  it("counts a day as exactly 24 hours, flooring a partial one", () => {
    expect(getMillisDifference(0, 1.5 * MILLIS_PER_DAY, { unit: "days" })).toBe(1);
  });

  // `null` used to read as 0, the epoch.
  it("returns NaN for null, undefined or NaN instead of reading the epoch", () => {
    expect(getMillisDifference(null, 1000)).toBeNaN();
    expect(getMillisDifference(1000, undefined, { unit: "seconds" })).toBeNaN();
    expect(getMillisDifference(Number.NaN, 1000)).toBeNaN();
  });
});
