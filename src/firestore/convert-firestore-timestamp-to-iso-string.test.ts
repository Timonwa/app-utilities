import { describe, expect, it } from "vitest";
import { makeTimestampLike, SECONDS } from "./_test-helpers.js";
import { convertFirestoreTimestampToIsoString } from "./index.js";

describe("convertFirestoreTimestampToIsoString", () => {
  it("converts a serialized wire shape exactly", () => {
    expect(
      convertFirestoreTimestampToIsoString({ seconds: SECONDS, nanoseconds: 0 }),
    ).toBe("2024-01-15T00:00:00.000Z");
  });

  it("converts a live SDK-shaped timestamp", () => {
    expect(convertFirestoreTimestampToIsoString(makeTimestampLike(SECONDS))).toBe(
      "2024-01-15T00:00:00.000Z",
    );
  });

  it("carries nanoseconds through as milliseconds and drops the rest", () => {
    expect(
      convertFirestoreTimestampToIsoString({
        seconds: SECONDS,
        nanoseconds: 500_000_000,
      }),
    ).toBe("2024-01-15T00:00:00.500Z");
    expect(
      convertFirestoreTimestampToIsoString({ seconds: SECONDS, nanoseconds: 1_999_999 }),
    ).toBe("2024-01-15T00:00:00.001Z");
  });

  it("handles the epoch", () => {
    expect(convertFirestoreTimestampToIsoString({ seconds: 0, nanoseconds: 0 })).toBe(
      "1970-01-01T00:00:00.000Z",
    );
  });

  // Used to throw a TypeError; a conversion never throws, like convertDateToIsoString.
  it("returns an empty string for a value that isn't a valid timestamp", () => {
    expect(convertFirestoreTimestampToIsoString(null)).toBe("");
    expect(convertFirestoreTimestampToIsoString(undefined)).toBe("");
    expect(
      convertFirestoreTimestampToIsoString({ seconds: Number.NaN, nanoseconds: 0 }),
    ).toBe("");
    expect(convertFirestoreTimestampToIsoString({ seconds: 1e20 })).toBe("");
  });
});
