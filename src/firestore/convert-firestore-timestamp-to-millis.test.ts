import { describe, expect, it } from "vitest";
import { MILLIS, makeTimestampLike, SECONDS } from "./_test-helpers.js";
import { convertFirestoreTimestampToMillis } from "./index.js";

describe("convertFirestoreTimestampToMillis", () => {
  it("converts a serialized wire shape exactly", () => {
    expect(convertFirestoreTimestampToMillis({ seconds: SECONDS, nanoseconds: 0 })).toBe(
      MILLIS,
    );
  });

  it("converts a live SDK-shaped timestamp", () => {
    expect(convertFirestoreTimestampToMillis(makeTimestampLike(SECONDS))).toBe(MILLIS);
  });

  it("floors nanoseconds into whole milliseconds", () => {
    expect(
      convertFirestoreTimestampToMillis({ seconds: SECONDS, nanoseconds: 1_500_000 }),
    ).toBe(MILLIS + 1);
  });

  it("handles the epoch as zero", () => {
    expect(convertFirestoreTimestampToMillis({ seconds: 0, nanoseconds: 0 })).toBe(0);
  });

  describe("precision and invalid input", () => {
    it("truncates sub-millisecond precision by flooring", () => {
      expect(
        convertFirestoreTimestampToMillis({ seconds: 0, nanoseconds: 999_999 }),
      ).toBe(0);
      expect(
        convertFirestoreTimestampToMillis({ seconds: 0, nanoseconds: 1_999_999 }),
      ).toBe(1);
      expect(
        convertFirestoreTimestampToMillis({ seconds: -1, nanoseconds: 500_000_000 }),
      ).toBe(-500);
    });

    it("returns NaN for null and values that aren't valid timestamps", () => {
      const invalid: unknown[] = [
        null,
        undefined,
        { seconds: Number.POSITIVE_INFINITY },
        {},
      ];
      for (const value of invalid) {
        // @ts-expect-error -- untyped callers can pass anything
        expect(convertFirestoreTimestampToMillis(value)).toBeNaN();
      }
    });
  });
});
