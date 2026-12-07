import { describe, expect, it } from "vitest";
import { floorDateTimeLocalToHour } from "./index.js";

describe("floorDateTimeLocalToHour", () => {
  it("floors minutes to the top of the hour", () => {
    expect(floorDateTimeLocalToHour("2026-09-23T10:42")).toBe("2026-09-23T10:00");
    expect(floorDateTimeLocalToHour("2026-09-23T10:59")).toBe("2026-09-23T10:00");
  });

  it("leaves an on-the-hour value unchanged", () => {
    expect(floorDateTimeLocalToHour("2026-09-23T10:00")).toBe("2026-09-23T10:00");
  });

  it("returns an empty string for empty input", () => {
    expect(floorDateTimeLocalToHour("")).toBe("");
  });

  // Used to slice any string, so "garbage" came back as "garbage:00".
  // A step under 60 adds seconds, which used to give "".
  it("accepts and drops seconds and milliseconds", () => {
    expect(floorDateTimeLocalToHour("2026-09-23T10:42:59")).toBe("2026-09-23T10:00");
    expect(floorDateTimeLocalToHour("2026-09-23T23:59:59.999")).toBe("2026-09-23T23:00");
  });

  it("returns an empty string for anything that isn't a datetime-local value", () => {
    for (const value of [
      "garbage",
      "2026-09-23",
      "2026-09-23T10",
      "2026-09-23T10:42:60",
      "2026-09-23T10:42:",
      "2026-09-23T10:42:30.",
      "2026-09-23T10:42:30Z",
      "2026-09-23 10:42",
      "2026-13-01T10:42",
      "2026-02-30T10:42",
      "2026-09-23T24:00",
      "2026-09-23T10:60",
    ]) {
      expect(floorDateTimeLocalToHour(value)).toBe("");
    }
  });

  it("returns an empty string for null and undefined", () => {
    expect(floorDateTimeLocalToHour(null)).toBe("");
    expect(floorDateTimeLocalToHour(undefined)).toBe("");
  });
});
