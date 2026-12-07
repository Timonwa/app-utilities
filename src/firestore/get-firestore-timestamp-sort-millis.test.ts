import { describe, expect, it } from "vitest";
import {
  INVALID_TIMESTAMP_INPUTS,
  MILLIS,
  makeTimestampLike,
  SECONDS,
} from "./_test-helpers.js";
import { getFirestoreTimestampSortMillis } from "./index.js";

describe("getFirestoreTimestampSortMillis", () => {
  it("prefers a live toMillis over shape parsing", () => {
    expect(getFirestoreTimestampSortMillis(makeTimestampLike(SECONDS))).toBe(MILLIS);
  });
  it("parses wire shapes", () => {
    expect(getFirestoreTimestampSortMillis({ _seconds: SECONDS })).toBe(MILLIS);
  });
  it("returns the 0 sentinel for garbage, so sorts never branch", () => {
    expect(getFirestoreTimestampSortMillis(undefined)).toBe(0);
    expect(getFirestoreTimestampSortMillis("soon")).toBe(0);
  });

  // `{ toMillis: 5 }` used to throw, and an invalid shape leaked NaN into sorts.
  it("never throws on a non-callable toMillis and never returns NaN", () => {
    expect(getFirestoreTimestampSortMillis({ toMillis: 5 })).toBe(0);
    expect(getFirestoreTimestampSortMillis({ toMillis: 5, _seconds: SECONDS })).toBe(
      MILLIS,
    );
    expect(getFirestoreTimestampSortMillis({ toMillis: () => Number.NaN })).toBe(0);
    for (const value of INVALID_TIMESTAMP_INPUTS) {
      expect(getFirestoreTimestampSortMillis(value)).toBe(0);
    }
  });
});
