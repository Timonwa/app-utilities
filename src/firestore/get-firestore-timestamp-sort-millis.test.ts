import { describe, expect, it } from "vitest";
import {
  INVALID_TIMESTAMP_INPUTS,
  MILLIS,
  makeTimestampLike,
  SECONDS,
} from "./_test-helpers.js";
import { getFirestoreTimestampSortMillis } from "./index.js";

describe("getFirestoreTimestampSortMillis", () => {
  it("reads a live timestamp from its seconds and nanoseconds", () => {
    expect(getFirestoreTimestampSortMillis(makeTimestampLike(SECONDS))).toBe(MILLIS);
  });

  it("parses wire shapes and ISO date-times with an offset", () => {
    expect(getFirestoreTimestampSortMillis({ _seconds: SECONDS })).toBe(MILLIS);
    expect(getFirestoreTimestampSortMillis("2024-01-15T00:00:00Z")).toBe(MILLIS);
  });

  it("returns the 0 sentinel for garbage, so sorts never branch", () => {
    expect(getFirestoreTimestampSortMillis(undefined)).toBe(0);
    expect(getFirestoreTimestampSortMillis("soon")).toBe(0);
    for (const value of INVALID_TIMESTAMP_INPUTS) {
      expect(getFirestoreTimestampSortMillis(value)).toBe(0);
    }
  });

  // A callable toMillis used to be trusted, so a throwing one broke the whole sort.
  it("never calls the value's own toMillis", () => {
    const throwing = {
      seconds: SECONDS,
      nanoseconds: 0,
      toMillis: () => {
        throw new Error("boom");
      },
    };
    expect(getFirestoreTimestampSortMillis(throwing)).toBe(MILLIS);
    expect(getFirestoreTimestampSortMillis({ toMillis: () => MILLIS })).toBe(0);
    expect(getFirestoreTimestampSortMillis({ toMillis: 5, _seconds: SECONDS })).toBe(
      MILLIS,
    );
  });
});
