import { describe, expect, it } from "vitest";
import { formatMillisToReadableDate } from "./index.js";

describe("formatMillisToReadableDate", () => {
  it("formats the long local date", () => {
    expect(
      formatMillisToReadableDate(new Date(2024, 0, 15, 12).getTime(), {
        locale: "en-US",
      }),
    ).toBe("January 15, 2024");
  });

  it("localises through the locale argument", () => {
    expect(
      formatMillisToReadableDate(new Date(2024, 0, 15, 12).getTime(), { locale: "fr" }),
    ).toBe("15 janvier 2024");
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
      expect(formatMillisToReadableDate(millis)).toBe("");
    }
  });

  it("falls back to the runtime locale for an invalid one", () => {
    expect(
      formatMillisToReadableDate(new Date(2024, 0, 15).getTime(), { locale: "en_US" }),
    ).toBe(formatMillisToReadableDate(new Date(2024, 0, 15).getTime()));
  });

  it("uses dateStyle instead of the long-date defaults rather than throwing", () => {
    expect(
      formatMillisToReadableDate(new Date(2024, 0, 15).getTime(), {
        locale: "en-US",
        dateStyle: "full",
      }),
    ).toBe("Monday, January 15, 2024");
  });

  it("takes a timeZone through its Intl options", () => {
    expect(
      formatMillisToReadableDate(Date.UTC(2024, 0, 15, 23, 30), {
        locale: "en-US",
        timeZone: "Africa/Lagos",
      }),
    ).toBe("January 16, 2024");
  });

  // Used to default to "en-US" while the Date version used the runtime's locale.
  it("defaults the locale to the runtime's", () => {
    const options = { year: "numeric", month: "long", day: "numeric" } as const;
    const millis = new Date(2024, 0, 15).getTime();
    expect(formatMillisToReadableDate(millis)).toBe(
      new Intl.DateTimeFormat(undefined, options).format(millis),
    );
  });
});
