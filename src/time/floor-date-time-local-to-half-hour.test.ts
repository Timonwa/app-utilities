import { describe, expect, it } from "vitest";
import { floorDateTimeLocalToHalfHour } from "./index.js";

describe("floorDateTimeLocalToHalfHour", () => {
  it("floors to the preceding half-hour", () => {
    expect(floorDateTimeLocalToHalfHour("2026-09-23T10:42")).toBe("2026-09-23T10:30");
    expect(floorDateTimeLocalToHalfHour("2026-09-23T10:12")).toBe("2026-09-23T10:00");
  });

  it("leaves values already on the boundary alone", () => {
    expect(floorDateTimeLocalToHalfHour("2026-09-23T10:30")).toBe("2026-09-23T10:30");
    expect(floorDateTimeLocalToHalfHour("2026-09-23T10:00")).toBe("2026-09-23T10:00");
  });

  // Used to slice any string, so "garbage" came back as "garbage00".
  it("returns an empty string for anything that isn't a datetime-local value", () => {
    for (const value of [
      "",
      "garbage",
      "2026-09-23",
      "2026-09-23T10:42:60",
      "2026-09-23T10:42:30.1234",
      "2026-09-23T10:42:3",
      "2024-02-30T10:42",
      "2026-09-23T25:00",
    ]) {
      expect(floorDateTimeLocalToHalfHour(value)).toBe("");
    }
  });

  // A step under 60 adds seconds, which used to give "".
  it("accepts and drops seconds and milliseconds", () => {
    expect(floorDateTimeLocalToHalfHour("2026-09-23T10:42:59")).toBe("2026-09-23T10:30");
    expect(floorDateTimeLocalToHalfHour("2026-09-23T10:29:59.999")).toBe(
      "2026-09-23T10:00",
    );
    expect(floorDateTimeLocalToHalfHour("2026-09-23T10:30:00.5")).toBe(
      "2026-09-23T10:30",
    );
  });

  it("stays linear on a long run of digits after the minutes", () => {
    expect(
      floorDateTimeLocalToHalfHour(`2026-09-23T10:42:00.${"1".repeat(200_000)}`),
    ).toBe("");
  });

  it("returns an empty string for null and undefined", () => {
    expect(floorDateTimeLocalToHalfHour(null)).toBe("");
    expect(floorDateTimeLocalToHalfHour(undefined)).toBe("");
  });
});
