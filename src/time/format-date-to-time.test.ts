import { describe, expect, it } from "vitest";
import { formatDateToTime } from "./index.js";

describe("formatDateToTime", () => {
  it("returns the local HH:MM:SS portion", () => {
    expect(formatDateToTime(new Date(2024, 0, 15, 15, 30, 45))).toBe("15:30:45");
  });

  it("zero-pads every segment", () => {
    expect(formatDateToTime(new Date(2024, 0, 15, 5, 3, 7))).toBe("05:03:07");
  });

  it("returns midnight as 00:00:00", () => {
    expect(formatDateToTime(new Date(2024, 0, 15))).toBe("00:00:00");
  });

  it("returns the time on a timeZone's clock when one is given", () => {
    const instant = new Date("2024-01-15T15:30:45Z");
    expect(formatDateToTime(instant, { timeZone: "UTC" })).toBe("15:30:45");
    expect(formatDateToTime(instant, { timeZone: "Africa/Lagos" })).toBe("16:30:45");
  });

  // An Invalid Date used to give "Invalid", and null threw.
  it("returns an empty string for an Invalid Date, null or an unknown zone", () => {
    expect(formatDateToTime(new Date(Number.NaN))).toBe("");
    expect(formatDateToTime(null)).toBe("");
    expect(formatDateToTime(undefined)).toBe("");
    expect(formatDateToTime(new Date(2024, 0, 15), { timeZone: "Mars/Olympus" })).toBe(
      "",
    );
  });
});
