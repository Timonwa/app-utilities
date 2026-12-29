import { describe, expect, it } from "vitest";
import { convertUnixSecondsToDate } from "./index.js";

describe("convertUnixSecondsToDate", () => {
  it("gives the Date at the same instant", () => {
    expect(convertUnixSecondsToDate(1_705_276_800).toISOString()).toBe(
      "2024-01-15T00:00:00.000Z",
    );
  });

  it("handles the epoch and negative (pre-1970) seconds", () => {
    expect(convertUnixSecondsToDate(0).getTime()).toBe(0);
    expect(convertUnixSecondsToDate(-86_400).toISOString()).toBe(
      "1969-12-31T00:00:00.000Z",
    );
  });

  // 1.001 * 1000 is 1000.9999999999999, which a Date would cut down to 1000.
  it("keeps a fraction to the nearest millisecond", () => {
    expect(convertUnixSecondsToDate(1.001).getTime()).toBe(1001);
    expect(convertUnixSecondsToDate(-1.001).getTime()).toBe(-1001);
  });

  it("returns an Invalid Date for null, undefined, NaN and out-of-range seconds", () => {
    expect(convertUnixSecondsToDate(null).getTime()).toBeNaN();
    expect(convertUnixSecondsToDate(undefined).getTime()).toBeNaN();
    expect(convertUnixSecondsToDate(Number.NaN).getTime()).toBeNaN();
    expect(convertUnixSecondsToDate(Number.POSITIVE_INFINITY).getTime()).toBeNaN();
    expect(convertUnixSecondsToDate(8.64e12 + 1).getTime()).toBeNaN();
  });
});
