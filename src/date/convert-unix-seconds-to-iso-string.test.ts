import { describe, expect, it } from "vitest";
import { convertUnixSecondsToIsoString } from "./index.js";

describe("convertUnixSecondsToIsoString", () => {
  it("converts seconds to the full ISO string", () => {
    expect(convertUnixSecondsToIsoString(1_705_276_800)).toBe("2024-01-15T00:00:00.000Z");
    expect(convertUnixSecondsToIsoString(0)).toBe("1970-01-01T00:00:00.000Z");
    expect(convertUnixSecondsToIsoString(-1)).toBe("1969-12-31T23:59:59.000Z");
  });

  it("keeps a fraction to the millisecond", () => {
    expect(convertUnixSecondsToIsoString(1_705_276_800.123)).toBe(
      "2024-01-15T00:00:00.123Z",
    );
  });

  it("returns an empty string for null, undefined, NaN and out-of-range seconds", () => {
    expect(convertUnixSecondsToIsoString(null)).toBe("");
    expect(convertUnixSecondsToIsoString(undefined)).toBe("");
    expect(convertUnixSecondsToIsoString(Number.NaN)).toBe("");
    expect(convertUnixSecondsToIsoString(Number.POSITIVE_INFINITY)).toBe("");
    expect(convertUnixSecondsToIsoString(8.64e12 + 1)).toBe("");
  });
});
