import { describe, expect, it } from "vitest";
import { formatMillisToClockDuration } from "./index.js";

describe("formatMillisToClockDuration", () => {
  it("formats as zero-padded HH:MM:SS", () => {
    expect(formatMillisToClockDuration(3_661_000)).toBe("01:01:01");
    expect(formatMillisToClockDuration(0)).toBe("00:00:00");
  });

  it("floors partial seconds", () => {
    expect(formatMillisToClockDuration(1999)).toBe("00:00:01");
  });

  it("lets hours grow past two digits rather than wrapping", () => {
    expect(formatMillisToClockDuration(100 * 3_600_000)).toBe("100:00:00");
  });

  // Used to print "-1:-2:-1".
  it("formats a negative duration as its absolute value with a leading minus", () => {
    expect(formatMillisToClockDuration(-61_000)).toBe("-00:01:01");
    expect(formatMillisToClockDuration(-3_661_999)).toBe("-01:01:01");
  });

  it("drops the minus when the duration floors to zero", () => {
    expect(formatMillisToClockDuration(-999)).toBe("00:00:00");
    expect(formatMillisToClockDuration(-0)).toBe("00:00:00");
  });

  // Used to print "NaN:NaN:NaN" and "Infinity:NaN:NaN".
  it("returns an empty string for null, NaN, infinities and unsafe magnitudes", () => {
    for (const value of [
      Number.NaN,
      Infinity,
      -Infinity,
      Number.MAX_VALUE,
      null,
      undefined,
    ]) {
      expect(formatMillisToClockDuration(value)).toBe("");
    }
  });
});
