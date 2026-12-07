import { describe, expect, it } from "vitest";
import { addMinutesToTime } from "./index.js";

describe("clock arithmetic", () => {
  it("adds minutes, wrapping midnight", () => {
    expect(addMinutesToTime("14:30", 45)).toBe("15:15");
    expect(addMinutesToTime("23:30", 45)).toBe("00:15");
  });

  it("subtracts with a negative amount", () => {
    expect(addMinutesToTime("14:30", -45)).toBe("13:45");
  });

  it("zero-pads both segments", () => {
    expect(addMinutesToTime("09:00", 5)).toBe("09:05");
  });

  it("wraps below midnight when subtracting", () => {
    expect(addMinutesToTime("00:15", -30)).toBe("23:45");
  });

  // Garbage used to read as 00:00 and come back as a real-looking time.
  it("returns an empty string for an invalid or missing time", () => {
    expect(addMinutesToTime("garbage", 30)).toBe("");
    expect(addMinutesToTime("25:99", 30)).toBe("");
    expect(addMinutesToTime(null, 30)).toBe("");
    expect(addMinutesToTime(undefined, 30)).toBe("");
  });

  it("returns an empty string for non-finite minutes", () => {
    expect(addMinutesToTime("14:30", Number.NaN)).toBe("");
    expect(addMinutesToTime("14:30", Number.POSITIVE_INFINITY)).toBe("");
  });

  // A fraction used to leak into the output ("14:30.5").
  it("floors fractional minutes", () => {
    expect(addMinutesToTime("14:30", 0.5)).toBe("14:30");
    expect(addMinutesToTime("14:30", 1.9)).toBe("14:31");
    expect(addMinutesToTime("14:30", -0.5)).toBe("14:29");
  });

  it("drops the seconds of an HH:MM:SS input", () => {
    expect(addMinutesToTime("14:30:45", 1)).toBe("14:31");
  });
});
