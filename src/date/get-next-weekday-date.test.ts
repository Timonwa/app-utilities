import { afterEach, describe, expect, it, vi } from "vitest";
import { formatDateToIsoDate, getNextWeekdayDate } from "./index.js";

afterEach(() => {
  vi.useRealTimers();
});

describe("getNextWeekdayDate", () => {
  it("counts from now by default and lands on the asked weekday", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2024, 0, 15, 9, 0));
    expect(formatDateToIsoDate(getNextWeekdayDate(5))).toBe("2024-01-19");
    expect(formatDateToIsoDate(getNextWeekdayDate(1))).toBe("2024-01-15");
  });

  it("counts forward from an explicit start date", () => {
    // 2024-01-15 was a Monday.
    const monday = new Date(2024, 0, 15);
    expect(formatDateToIsoDate(getNextWeekdayDate(5, monday))).toBe("2024-01-19");
  });

  it("returns the start date itself when it already matches", () => {
    const monday = new Date(2024, 0, 15);
    expect(formatDateToIsoDate(getNextWeekdayDate(1, monday))).toBe("2024-01-15");
  });

  it("wraps into the next week when the weekday has passed", () => {
    const friday = new Date(2024, 0, 19);
    expect(formatDateToIsoDate(getNextWeekdayDate(1, friday))).toBe("2024-01-22");
  });

  it("returns an Invalid Date for a weekday outside 0–6 or not a whole number", () => {
    const monday = new Date(2024, 0, 15);
    for (const weekday of [7, -1, 2.5, Number.NaN]) {
      expect(Number.isNaN(getNextWeekdayDate(weekday, monday).getTime())).toBe(true);
    }
  });

  it("returns an Invalid Date for a null start date", () => {
    expect(Number.isNaN(getNextWeekdayDate(5, null).getTime())).toBe(true);
  });

  it("keeps the start date's time of day", () => {
    const next = getNextWeekdayDate(5, new Date(2024, 0, 15, 14, 30));
    expect([next.getDate(), next.getHours(), next.getMinutes()]).toEqual([19, 14, 30]);
  });
});
