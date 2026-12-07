import { describe, expect, it } from "vitest";
import { formatTimeTo12Hour } from "./index.js";

const formatWithIntl = (locale: string, hours: number, minutes: number) =>
  new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    hourCycle: "h12",
    timeZone: "UTC",
  })
    .format(new Date(Date.UTC(2000, 0, 1, hours, minutes)))
    .replaceAll("\u202f", " ");

describe("formatTimeTo12Hour", () => {
  it("formats a 24-hour time and returns an empty string for junk", () => {
    expect(formatTimeTo12Hour("14:30")).toBe("2:30 PM");
    expect(formatTimeTo12Hour("nope")).toBe("");
  });

  it("handles midnight and noon", () => {
    expect(formatTimeTo12Hour("00:05")).toBe("12:05 AM");
    expect(formatTimeTo12Hour("12:00")).toBe("12:00 PM");
  });

  it("returns an empty string when a segment is missing or not a number", () => {
    expect(formatTimeTo12Hour("")).toBe("");
    expect(formatTimeTo12Hour("14")).toBe("");
    expect(formatTimeTo12Hour("aa:bb")).toBe("");
  });

  // Used to give "1:99 PM", "12:00 PM" and "10:30 AM".
  it("returns an empty string for impossible or malformed times", () => {
    for (const time of [
      "25:99",
      "24:00",
      "1e1:30",
      "12:60",
      "-1:30",
      "12:3",
      " 9:30",
      "9:30 ",
      "0x9:30",
      "14:30:60",
    ]) {
      expect(formatTimeTo12Hour(time)).toBe("");
    }
  });

  it("returns an empty string for null and undefined", () => {
    expect(formatTimeTo12Hour(null)).toBe("");
    expect(formatTimeTo12Hour(undefined)).toBe("");
  });

  it("accepts a one-digit hour and drops seconds", () => {
    expect(formatTimeTo12Hour("9:05")).toBe("9:05 AM");
    expect(formatTimeTo12Hour("23:59:59")).toBe("11:59 PM");
  });

  // Used to hard-code "AM" and "PM".
  it("localizes the period through the locale option", () => {
    expect(formatTimeTo12Hour("14:30", { locale: "ja" })).toBe(
      formatWithIntl("ja", 14, 30),
    );
    expect(formatTimeTo12Hour("00:05", { locale: "ko" })).toBe(
      formatWithIntl("ko", 0, 5),
    );
    expect(formatTimeTo12Hour("14:30", { locale: "en-US" })).toBe("2:30 PM");
    expect(formatTimeTo12Hour("14:30", null)).toBe("2:30 PM");
  });

  it("falls back to the runtime locale for an invalid one", () => {
    const runtimeLocale = new Intl.DateTimeFormat().resolvedOptions().locale;
    expect(formatTimeTo12Hour("14:30", { locale: "xx-invalid!!" })).toBe(
      formatTimeTo12Hour("14:30", { locale: runtimeLocale }),
    );
  });

  it("still rejects impossible times with a locale", () => {
    expect(formatTimeTo12Hour("24:00", { locale: "ja" })).toBe("");
  });
});
