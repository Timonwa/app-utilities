import { describe, expect, it } from "vitest";
import { MILLIS, makeTimestampLike, SECONDS } from "./_test-helpers.js";
import { isSerializedFirestoreTimestamp } from "./index.js";

describe("isSerializedFirestoreTimestamp", () => {
  it("accepts both wire spellings and rejects the rest", () => {
    expect(isSerializedFirestoreTimestamp({ seconds: SECONDS })).toBe(true);
    expect(isSerializedFirestoreTimestamp({ _seconds: SECONDS, _nanoseconds: 0 })).toBe(
      true,
    );
    expect(isSerializedFirestoreTimestamp(new Date(MILLIS))).toBe(false);
    expect(isSerializedFirestoreTimestamp(null)).toBe(false);
  });

  it("requires seconds to be a number", () => {
    expect(isSerializedFirestoreTimestamp({ seconds: "123" })).toBe(false);
    expect(isSerializedFirestoreTimestamp({ nanoseconds: 0 })).toBe(false);
  });

  it("rejects primitives and arrays", () => {
    expect(isSerializedFirestoreTimestamp(SECONDS)).toBe(false);
    expect(isSerializedFirestoreTimestamp([SECONDS, 0])).toBe(false);
  });

  // Any numeric seconds used to pass, including NaN and a live Timestamp.
  it("rejects non-finite seconds, out-of-range nanoseconds and a live Timestamp", () => {
    expect(isSerializedFirestoreTimestamp({ seconds: Number.NaN })).toBe(false);
    expect(isSerializedFirestoreTimestamp({ _seconds: Number.POSITIVE_INFINITY })).toBe(
      false,
    );
    expect(isSerializedFirestoreTimestamp({ seconds: SECONDS, nanoseconds: -1 })).toBe(
      false,
    );
    expect(isSerializedFirestoreTimestamp({ seconds: SECONDS, nanoseconds: 1e9 })).toBe(
      false,
    );
    expect(isSerializedFirestoreTimestamp({ seconds: SECONDS, nanoseconds: "0" })).toBe(
      false,
    );
    expect(isSerializedFirestoreTimestamp(makeTimestampLike(SECONDS))).toBe(false);
  });
});
