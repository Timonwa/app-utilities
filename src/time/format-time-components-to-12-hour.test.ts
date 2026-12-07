import { describe, expect, it } from "vitest";
import { convertTimeTo24Hour, formatTimeComponentsTo12Hour } from "./index.js";

describe("formatTimeComponentsTo12Hour", () => {
  it("handles noon and midnight, the two everyone gets wrong", () => {
    expect(formatTimeComponentsTo12Hour({ hours: 0, minutes: 5 })).toBe("12:05 AM");
    expect(formatTimeComponentsTo12Hour({ hours: 12, minutes: 0 })).toBe("12:00 PM");
    expect(formatTimeComponentsTo12Hour({ hours: 14, minutes: 30 })).toBe("2:30 PM");
  });

  it("round-trips through the 24-hour converter", () => {
    const time = convertTimeTo24Hour({ hours: 2, minutes: 30, period: "PM" });
    expect(time && formatTimeComponentsTo12Hour(time)).toBe("2:30 PM");
  });

  it("pads minutes but never hours", () => {
    expect(formatTimeComponentsTo12Hour({ hours: 14, minutes: 5 })).toBe("2:05 PM");
    expect(formatTimeComponentsTo12Hour({ hours: 23, minutes: 59 })).toBe("11:59 PM");
  });

  // Used to give "9:5.5 AM", "12:00 AM" for NaN and "1:99 PM" for 25:99.
  it("returns an empty string unless both parts are whole numbers in range", () => {
    const invalid: Array<[number, number]> = [
      [9, 5.5],
      [9.5, 0],
      [Number.NaN, 0],
      [0, Number.NaN],
      [24, 0],
      [25, 99],
      [-1, 0],
      [12, 60],
      [12, -1],
      [Number.POSITIVE_INFINITY, 0],
    ];
    for (const [hours, minutes] of invalid) {
      expect(formatTimeComponentsTo12Hour({ hours, minutes })).toBe("");
    }
  });

  it("returns an empty string for a null argument", () => {
    // @ts-expect-error -- a JavaScript caller can pass null
    expect(formatTimeComponentsTo12Hour(null)).toBe("");
  });

  it("accepts the edges of the range", () => {
    expect(formatTimeComponentsTo12Hour({ hours: 0, minutes: 0 })).toBe("12:00 AM");
    expect(formatTimeComponentsTo12Hour({ hours: 23, minutes: 59 })).toBe("11:59 PM");
    expect(formatTimeComponentsTo12Hour({ hours: 11, minutes: 59 })).toBe("11:59 AM");
  });
});
