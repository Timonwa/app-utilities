import { describe, expect, it } from "vitest";
import { formatDateToDateTimeLocal, parseDateTimeLocal } from "./index.js";

describe("formatDateToDateTimeLocal", () => {
  it("shows the zone's wall clock, crossing the date line when it must", () => {
    const instant = new Date("2026-03-08T23:30:00Z");
    expect(formatDateToDateTimeLocal(instant, { timeZone: "Africa/Lagos" })).toBe(
      "2026-03-09T00:30",
    );
    expect(formatDateToDateTimeLocal(instant, { timeZone: "America/New_York" })).toBe(
      "2026-03-08T19:30",
    );
  });

  it("adds seconds on request and pads small years", () => {
    const instant = new Date("0099-06-01T00:00:07Z");
    expect(
      formatDateToDateTimeLocal(instant, { timeZone: "UTC", includeSeconds: true }),
    ).toBe("0099-06-01T00:00:07");
  });

  it("round-trips with parseDateTimeLocal", () => {
    const value = "2026-07-15T09:45";
    const parsed = parseDateTimeLocal(value, { timeZone: "Europe/London" });
    expect(
      parsed && formatDateToDateTimeLocal(parsed, { timeZone: "Europe/London" }),
    ).toBe(value);
  });

  it("degrades to an empty string", () => {
    expect(formatDateToDateTimeLocal(new Date(""), { timeZone: "UTC" })).toBe("");
    expect(
      formatDateToDateTimeLocal(new Date(2024, 0, 15), { timeZone: "Mars/Olympus" }),
    ).toBe("");
    expect(formatDateToDateTimeLocal(null, { timeZone: "UTC" })).toBe("");
  });
});
