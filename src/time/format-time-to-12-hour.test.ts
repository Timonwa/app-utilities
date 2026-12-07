import { describe, expect, it } from "vitest";
import { formatTimeTo12Hour } from "./index.js";

describe("formatTimeTo12Hour", () => {
  it("formats a 24-hour time and returns an empty string for junk", () => {
    expect(formatTimeTo12Hour("14:30")).toBe("2:30 PM");
    expect(formatTimeTo12Hour("nope")).toBe("");
  });

  it("handles midnight and noon", () => {
    expect(formatTimeTo12Hour("00:05")).toBe("12:05 AM");
    expect(formatTimeTo12Hour("12:00")).toBe("12:00 PM");
  });

  it("returns an empty string when a segment is missing or not a number", () => {
    expect(formatTimeTo12Hour("")).toBe("");
    expect(formatTimeTo12Hour("14")).toBe("");
    expect(formatTimeTo12Hour("aa:bb")).toBe("");
  });

  // Used to give "1:99 PM", "12:00 PM" and "10:30 AM".
  it("returns an empty string for impossible or malformed times", () => {
    for (const time of [
      "25:99",
      "24:00",
      "1e1:30",
      "12:60",
      "-1:30",
      "12:3",
      " 9:30",
      "9:30 ",
      "0x9:30",
      "14:30:60",
    ]) {
      expect(formatTimeTo12Hour(time)).toBe("");
    }
  });

  it("returns an empty string for null and undefined", () => {
    expect(formatTimeTo12Hour(null)).toBe("");
    expect(formatTimeTo12Hour(undefined)).toBe("");
  });

  it("accepts a one-digit hour and drops seconds", () => {
    expect(formatTimeTo12Hour("9:05")).toBe("9:05 AM");
    expect(formatTimeTo12Hour("23:59:59")).toBe("11:59 PM");
  });
});
