import { describe, expect, it } from "vitest";
import { MILLIS, makeTimestampLike, SECONDS } from "./_test-helpers.js";
import { convertFirestoreTimestampToDate } from "./index.js";

describe("convertFirestoreTimestampToDate", () => {
  it("converts a serialized shape to the exact instant", () => {
    expect(
      convertFirestoreTimestampToDate({ seconds: SECONDS, nanoseconds: 0 }).getTime(),
    ).toBe(MILLIS);
  });

  it("accepts live timestamps and the underscore wire spelling", () => {
    expect(convertFirestoreTimestampToDate(makeTimestampLike(SECONDS)).getTime()).toBe(
      MILLIS,
    );
    expect(
      convertFirestoreTimestampToDate({ _seconds: SECONDS, _nanoseconds: 0 }).getTime(),
    ).toBe(MILLIS);
  });

  it("floors nanoseconds to the millisecond", () => {
    expect(
      convertFirestoreTimestampToDate({
        seconds: SECONDS,
        nanoseconds: 500_999_999,
      }).getTime(),
    ).toBe(MILLIS + 500);
  });

  it("returns an Invalid Date for a typed input holding NaN, null or undefined", () => {
    const date = convertFirestoreTimestampToDate({ seconds: Number.NaN, nanoseconds: 0 });
    expect(date).toBeInstanceOf(Date);
    expect(date.getTime()).toBeNaN();
    expect(convertFirestoreTimestampToDate(null).getTime()).toBeNaN();
    expect(convertFirestoreTimestampToDate(undefined).getTime()).toBeNaN();
  });
});
