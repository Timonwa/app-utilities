import { describe, expect, it } from "vitest";
import { convertMillisToUnixSeconds, convertUnixSecondsToMillis } from "./index.js";

describe("convertUnixSecondsToMillis", () => {
  it("multiplies seconds into millis", () => {
    expect(convertUnixSecondsToMillis(1_705_276_800)).toBe(1_705_276_800_000);
    expect(convertUnixSecondsToMillis(0)).toBe(0);
    expect(convertUnixSecondsToMillis(-86_400)).toBe(-86_400_000);
  });

  // 2151836262.925 * 1000 is not 2151836262925 in floating point.
  it("gives back exactly the millis convertMillisToUnixSeconds was given", () => {
    for (const millis of [2_151_836_262_925, 1_705_276_800_123, 1001, -1001, 8.64e15]) {
      expect(convertUnixSecondsToMillis(convertMillisToUnixSeconds(millis))).toBe(millis);
    }
  });

  it("returns NaN for null, undefined, NaN, infinities and out-of-range seconds", () => {
    expect(convertUnixSecondsToMillis(null)).toBeNaN();
    expect(convertUnixSecondsToMillis(undefined)).toBeNaN();
    expect(convertUnixSecondsToMillis(Number.NaN)).toBeNaN();
    expect(convertUnixSecondsToMillis(Number.NEGATIVE_INFINITY)).toBeNaN();
    expect(convertUnixSecondsToMillis(8.64e12 + 1)).toBeNaN();
  });
});
