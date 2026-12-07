import { describe, expect, it } from "vitest";
import {
  formatMillisToClockDuration,
  formatMillisToDuration,
  formatMillisToShortDuration,
  formatSecondsToClockDuration,
} from "./index.js";

describe("formatSecondsToClockDuration", () => {
  it("covers the three shapes", () => {
    expect(formatSecondsToClockDuration(3661)).toBe("01:01:01");
    expect(formatSecondsToClockDuration(90, false)).toBe("01:30");
    expect(formatMillisToClockDuration(3_661_000)).toBe("01:01:01");
    expect(formatMillisToDuration(90_061_000)).toBe("1 day, 1 hour, 1 minute, 1 second");
    expect(formatMillisToShortDuration(9_000_000)).toBe("2h 30m");
    expect(formatMillisToDuration(0)).toBe("0 seconds");
  });

  it("keeps the hours segment when there are hours, even with includeHours off", () => {
    expect(formatSecondsToClockDuration(3661, false)).toBe("01:01:01");
    expect(formatSecondsToClockDuration(0, false)).toBe("00:00");
  });

  it("uses singular unit names for exactly one", () => {
    expect(formatMillisToDuration(1000)).toBe("1 second");
    expect(formatMillisToDuration(120_000)).toBe("2 minutes");
  });

  it("drops empty segments from the short shape", () => {
    expect(formatMillisToShortDuration(3_600_000)).toBe("1h");
    expect(formatMillisToShortDuration(2_700_000)).toBe("45m");
    expect(formatMillisToShortDuration(0)).toBe("0m");
  });

  // Used to print "00:01:1.5".
  it("floors fractional seconds", () => {
    expect(formatSecondsToClockDuration(61.5)).toBe("00:01:01");
    expect(formatSecondsToClockDuration(59.999, false)).toBe("00:59");
  });

  it("formats a negative duration as its absolute value with a leading minus", () => {
    expect(formatSecondsToClockDuration(-61)).toBe("-00:01:01");
    expect(formatSecondsToClockDuration(-61, false)).toBe("-01:01");
    expect(formatSecondsToClockDuration(-0.5)).toBe("00:00:00");
  });

  it("lets hours grow past two digits", () => {
    expect(formatSecondsToClockDuration(360_000)).toBe("100:00:00");
  });

  it("returns an empty string for null, NaN and infinities", () => {
    for (const value of [Number.NaN, Infinity, -Infinity, 1e300, null, undefined]) {
      expect(formatSecondsToClockDuration(value)).toBe("");
    }
  });
});
