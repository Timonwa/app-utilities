import { describe, expect, it } from "vitest";
import { INVALID_TIMESTAMP_INPUTS, MILLIS, SECONDS } from "./_test-helpers.js";
import { parseFirestoreTimestampToDate } from "./index.js";

describe("parseFirestoreTimestampToDate", () => {
  it("parses the serialized { _seconds, _nanoseconds } wire shape", () => {
    expect(
      parseFirestoreTimestampToDate({ _seconds: SECONDS, _nanoseconds: 0 })?.getTime(),
    ).toBe(MILLIS);
  });
  it("parses the SDK { seconds, nanoseconds } shape", () => {
    expect(
      parseFirestoreTimestampToDate({ seconds: SECONDS, nanoseconds: 0 })?.getTime(),
    ).toBe(MILLIS);
  });
  it("converts nanoseconds to whole milliseconds", () => {
    expect(
      parseFirestoreTimestampToDate({
        seconds: SECONDS,
        nanoseconds: 1_500_000,
      })?.getTime(),
    ).toBe(MILLIS + 1);
  });
  // A parse returns a new value: handing back the caller's Date let a mutation leak through.
  it("copies a Date and treats a number as millis", () => {
    const date = new Date(MILLIS);
    const parsed = parseFirestoreTimestampToDate(date);
    expect(parsed).not.toBe(date);
    expect(parsed?.getTime()).toBe(MILLIS);
    parsed?.setTime(0);
    expect(date.getTime()).toBe(MILLIS);
    expect(parseFirestoreTimestampToDate(MILLIS)?.getTime()).toBe(MILLIS);
  });

  // These used to come back as an Invalid Date instead of null.
  it("returns null for non-finite or out-of-range seconds, nanoseconds and millis", () => {
    for (const value of INVALID_TIMESTAMP_INPUTS) {
      expect(parseFirestoreTimestampToDate(value)).toBeNull();
    }
  });

  it("accepts the edges of the Date range and nothing past them", () => {
    expect(parseFirestoreTimestampToDate(8.64e15)?.getTime()).toBe(8.64e15);
    expect(parseFirestoreTimestampToDate(-8.64e15)?.getTime()).toBe(-8.64e15);
    expect(parseFirestoreTimestampToDate(8.64e15 + 1)).toBeNull();
    expect(
      parseFirestoreTimestampToDate({ seconds: 8.64e12, nanoseconds: 1e6 }),
    ).toBeNull();
  });

  it("accepts nanoseconds from 0 up to just under a second", () => {
    expect(
      parseFirestoreTimestampToDate({
        seconds: SECONDS,
        nanoseconds: 999_999_999,
      })?.getTime(),
    ).toBe(MILLIS + 999);
  });
  it("returns null for null, undefined, NaN and shapeless objects", () => {
    expect(parseFirestoreTimestampToDate(null)).toBeNull();
    expect(parseFirestoreTimestampToDate(undefined)).toBeNull();
    expect(parseFirestoreTimestampToDate(Number.NaN)).toBeNull();
    expect(parseFirestoreTimestampToDate({ sec: SECONDS })).toBeNull();
  });

  // Strings used to be rejected outright, though APIs send timestamps as ISO date-times.
  it("parses an ISO date-time with a Z or an offset to that instant", () => {
    expect(parseFirestoreTimestampToDate("2024-01-15T00:00:00Z")?.getTime()).toBe(MILLIS);
    expect(parseFirestoreTimestampToDate("2024-01-15T00:00:00.000Z")?.getTime()).toBe(
      MILLIS,
    );
    expect(parseFirestoreTimestampToDate("2024-01-15T01:00:00+01:00")?.getTime()).toBe(
      MILLIS,
    );
    expect(parseFirestoreTimestampToDate("2024-01-14T19:00:00-05:00")?.getTime()).toBe(
      MILLIS,
    );
  });

  it("returns null for a date-only string, one with no offset, or a non-ISO one", () => {
    for (const value of [
      "2024-01-15",
      "2024-01-15T00:00:00",
      "2024-02-31T00:00:00Z",
      "Mon, 15 Jan 2024 00:00:00 GMT",
      "soon",
      "",
    ]) {
      expect(parseFirestoreTimestampToDate(value)).toBeNull();
    }
  });
});
