import { describe, expect, it } from "vitest";
import { convertDateToIsoString, convertIsoStringToDate } from "./index.js";

describe("convertDateToIsoString", () => {
  it("returns the full ISO 8601 UTC string", () => {
    expect(convertDateToIsoString(new Date(Date.UTC(2024, 0, 15, 10, 30)))).toBe(
      "2024-01-15T10:30:00.000Z",
    );
  });

  it("round-trips with convertIsoStringToDate", () => {
    const date = new Date(Date.UTC(2024, 0, 15, 10, 30, 45, 123));
    expect(convertIsoStringToDate(convertDateToIsoString(date))?.getTime()).toBe(
      date.getTime(),
    );
  });

  it("formats the epoch", () => {
    expect(convertDateToIsoString(new Date(0))).toBe("1970-01-01T00:00:00.000Z");
  });

  // Used to throw the platform RangeError from toISOString().
  it("returns an empty string for an Invalid Date, null and undefined instead of throwing", () => {
    expect(convertDateToIsoString(new Date(Number.NaN))).toBe("");
    expect(convertDateToIsoString(null)).toBe("");
    expect(convertDateToIsoString(undefined)).toBe("");
  });
});
