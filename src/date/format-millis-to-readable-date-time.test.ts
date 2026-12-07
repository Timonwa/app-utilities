import { describe, expect, it } from "vitest";
import { formatMillisToReadableDateTime } from "./index.js";

describe("formatMillisToReadableDateTime", () => {
  it("includes the long local date and time", () => {
    const millis = new Date(2024, 0, 15, 15, 30).getTime();
    const formatted = formatMillisToReadableDateTime(millis, { locale: "en-US" });
    expect(formatted).toContain("January 15, 2024");
    expect(formatted).toContain("3:30");
  });

  it("localises through the locale argument", () => {
    const millis = new Date(2024, 0, 15, 12).getTime();
    expect(formatMillisToReadableDateTime(millis, { locale: "fr" })).toContain("janvier");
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
      expect(formatMillisToReadableDateTime(millis)).toBe("");
    }
  });

  it("matches its documented example", () => {
    expect(
      formatMillisToReadableDateTime(new Date(2024, 0, 15, 15, 30).getTime(), {
        locale: "en-US",
      }),
    ).toBe("January 15, 2024 at 3:30 PM");
  });

  it("shows the time in a timeZone when one is given", () => {
    expect(
      formatMillisToReadableDateTime(Date.UTC(2024, 0, 15, 15, 30), {
        locale: "en-US",
        timeZone: "UTC",
      }),
    ).toBe("January 15, 2024 at 3:30 PM");
  });

  // Used to default to "en-US" while the Date version used the runtime's locale.
  it("defaults the locale to the runtime's", () => {
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    } as const;
    const millis = new Date(2024, 0, 15, 15, 30).getTime();
    expect(formatMillisToReadableDateTime(millis)).toBe(
      new Intl.DateTimeFormat(undefined, options).format(millis),
    );
  });
});
