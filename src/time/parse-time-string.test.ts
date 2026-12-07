import { describe, expect, it } from "vitest";
import { parseTimeString } from "./index.js";

describe("parseTimeString", () => {
  it("parses HH:MM with seconds defaulting to zero", () => {
    expect(parseTimeString("14:30")).toEqual({ hours: 14, minutes: 30, seconds: 0 });
  });

  it("parses HH:MM:SS", () => {
    expect(parseTimeString("14:30:15")).toEqual({ hours: 14, minutes: 30, seconds: 15 });
  });

  it("parses a one-digit hour and zero-padded midnight", () => {
    expect(parseTimeString("9:05")).toEqual({ hours: 9, minutes: 5, seconds: 0 });
    expect(parseTimeString("00:00:00")).toEqual({ hours: 0, minutes: 0, seconds: 0 });
  });

  // Garbage used to read as 00:00:00, "25:99" as 25:99 and "2:30 PM" as 2:00.
  it("returns null for anything isValidTimeString rejects, never a guessed zero", () => {
    for (const time of [
      "",
      "7",
      "garbage",
      "25:99",
      "24:00",
      "14:60",
      "14:30:60",
      "2:30 PM",
      " 9:30",
      "9:30 ",
      "1e1:30",
      "-1:30",
      "12:3",
    ]) {
      expect(parseTimeString(time)).toBeNull();
    }
  });

  it("returns null for null and undefined", () => {
    expect(parseTimeString(null)).toBeNull();
    expect(parseTimeString(undefined)).toBeNull();
  });

  it("reads a pathological string in linear time", () => {
    expect(parseTimeString(`1${"1".repeat(200_000)}:30`)).toBeNull();
  });
});
