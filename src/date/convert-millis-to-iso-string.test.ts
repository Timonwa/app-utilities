import { describe, expect, it } from "vitest";
import { convertIsoStringToMillis, convertMillisToIsoString } from "./index.js";

describe("convertMillisToIsoString", () => {
  it("converts millis to the full ISO string", () => {
    expect(convertMillisToIsoString(1_705_276_800_000)).toBe("2024-01-15T00:00:00.000Z");
  });

  it("keeps millisecond precision", () => {
    expect(convertMillisToIsoString(1_705_276_800_123)).toBe("2024-01-15T00:00:00.123Z");
  });

  it("round-trips with convertIsoStringToMillis", () => {
    expect(convertIsoStringToMillis(convertMillisToIsoString(42))).toBe(42);
  });

  // Used to throw the platform RangeError from toISOString().
  it("returns an empty string for NaN, infinities and millis beyond a Date's range", () => {
    expect(convertMillisToIsoString(Number.NaN)).toBe("");
    expect(convertMillisToIsoString(Number.POSITIVE_INFINITY)).toBe("");
    expect(convertMillisToIsoString(8.64e15 + 1)).toBe("");
  });

  it("returns an empty string for null and undefined instead of the epoch", () => {
    expect(convertMillisToIsoString(null)).toBe("");
    expect(convertMillisToIsoString(undefined)).toBe("");
  });
});
