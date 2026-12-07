import { describe, expect, it } from "vitest";
import { INVALID_TIMESTAMP_INPUTS, MILLIS, SECONDS } from "./_test-helpers.js";
import { compareFirestoreTimestamps } from "./index.js";

describe("compareFirestoreTimestamps", () => {
  it("sorts mixed shapes ascending, with garbage first as the 0 sentinel", () => {
    const earlier = { _seconds: SECONDS };
    const later = new Date(MILLIS + 1000);
    expect([later, earlier, "junk"].sort(compareFirestoreTimestamps)).toEqual([
      "junk",
      earlier,
      later,
    ]);
  });

  it("returns the -1/0/1 contract for equal instants across shapes", () => {
    const wire = { seconds: SECONDS, nanoseconds: 0 };
    expect(compareFirestoreTimestamps(wire, new Date(MILLIS))).toBe(0);
    expect(compareFirestoreTimestamps(wire, new Date(MILLIS + 1))).toBe(-1);
    expect(compareFirestoreTimestamps(new Date(MILLIS + 1), wire)).toBe(1);
  });

  it("sorts every invalid value as the 0 sentinel, never NaN and never throwing", () => {
    const valid = { seconds: SECONDS, nanoseconds: 0 };
    for (const invalid of [...INVALID_TIMESTAMP_INPUTS, { toMillis: 5 }]) {
      expect(compareFirestoreTimestamps(invalid, valid)).toBe(-1);
      expect(compareFirestoreTimestamps(valid, invalid)).toBe(1);
      expect(compareFirestoreTimestamps(invalid, "junk")).toBe(0);
    }
  });
});
