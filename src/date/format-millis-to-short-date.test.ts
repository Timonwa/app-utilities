import { describe, expect, it } from "vitest";
import { formatMillisToShortDate } from "./index.js";

describe("formatMillisToShortDate", () => {
  it("formats the numeric short date with a 2-digit year", () => {
    expect(
      formatMillisToShortDate(new Date(2024, 0, 15).getTime(), { locale: "en-US" }),
    ).toBe("1/15/24");
  });

  it("respects day-first locales", () => {
    expect(
      formatMillisToShortDate(new Date(2024, 0, 15).getTime(), { locale: "en-GB" }),
    ).toBe("15/01/24");
  });

  it("returns an empty string for null, NaN and millis beyond a Date's range", () => {
    for (const millis of [
      null,
      undefined,
      Number.NaN,
      Number.POSITIVE_INFINITY,
      9e15,
      -9e15,
    ]) {
      expect(formatMillisToShortDate(millis)).toBe("");
    }
  });

  it("falls back to the runtime locale for an invalid one", () => {
    expect(
      formatMillisToShortDate(new Date(2024, 0, 15).getTime(), { locale: "en_US" }),
    ).toBe(formatMillisToShortDate(new Date(2024, 0, 15).getTime()));
  });

  it("shows the day in a timeZone when one is given", () => {
    expect(
      formatMillisToShortDate(Date.UTC(2024, 0, 15, 23, 30), {
        locale: "en-US",
        timeZone: "Africa/Lagos",
      }),
    ).toBe("1/16/24");
  });

  it("defaults the locale to the runtime's", () => {
    const options = { year: "2-digit", month: "numeric", day: "numeric" } as const;
    const millis = new Date(2024, 0, 15).getTime();
    expect(formatMillisToShortDate(millis)).toBe(
      new Intl.DateTimeFormat(undefined, options).format(millis),
    );
  });
});
