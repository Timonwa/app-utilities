import { describe, expect, it } from "vitest";
import { INVALID_TIMESTAMP_INPUTS, MILLIS, SECONDS } from "./_test-helpers.js";
import { compareFirestoreTimestamps } from "./index.js";

describe("compareFirestoreTimestamps", () => {
  // Unparseable values used to sort first as 0, tied with a real 1970-01-01 timestamp.
  it("sorts mixed shapes ascending, with anything unparseable last", () => {
    const earlier = { _seconds: SECONDS };
    const later = new Date(MILLIS + 1000);
    const epoch = { seconds: 0 };
    expect([later, "junk", earlier, epoch].sort(compareFirestoreTimestamps)).toEqual([
      epoch,
      earlier,
      later,
      "junk",
    ]);
  });

  it("returns the -1/0/1 contract for equal instants across shapes", () => {
    const wire = { seconds: SECONDS, nanoseconds: 0 };
    expect(compareFirestoreTimestamps(wire, new Date(MILLIS))).toBe(0);
    expect(compareFirestoreTimestamps(wire, "2024-01-15T00:00:00Z")).toBe(0);
    expect(compareFirestoreTimestamps(wire, new Date(MILLIS + 1))).toBe(-1);
    expect(compareFirestoreTimestamps(new Date(MILLIS + 1), wire)).toBe(1);
  });

  it("sorts every invalid value after a valid one and treats two as equal", () => {
    const valid = { seconds: SECONDS, nanoseconds: 0 };
    for (const invalid of [...INVALID_TIMESTAMP_INPUTS, { toMillis: 5 }]) {
      expect(compareFirestoreTimestamps(invalid, valid)).toBe(1);
      expect(compareFirestoreTimestamps(valid, invalid)).toBe(-1);
      expect(compareFirestoreTimestamps(invalid, "junk")).toBe(0);
    }
  });
});
