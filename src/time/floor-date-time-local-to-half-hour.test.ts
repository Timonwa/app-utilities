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
  it("returns an empty string for anything that isn't exactly YYYY-MM-DDTHH:mm", () => {
    for (const value of [
      "",
      "garbage",
      "2026-09-23",
      "2026-09-23T10:42:30",
      "2024-02-30T10:42",
      "2026-09-23T25:00",
    ]) {
      expect(floorDateTimeLocalToHalfHour(value)).toBe("");
    }
  });

  it("returns an empty string for null and undefined", () => {
    expect(floorDateTimeLocalToHalfHour(null)).toBe("");
    expect(floorDateTimeLocalToHalfHour(undefined)).toBe("");
  });
});
