import { describe, expect, it } from "vitest";
import { convertTimeTo24Hour, formatTimeComponentsTo12Hour } from "./index.js";

describe("convertTimeTo24Hour", () => {
  it("adds twelve to PM hours other than 12", () => {
    expect(convertTimeTo24Hour({ hours: 2, minutes: 30, period: "PM" })).toEqual({
      hours: 14,
      minutes: 30,
    });
    expect(convertTimeTo24Hour({ hours: 11, minutes: 59, period: "PM" })).toEqual({
      hours: 23,
      minutes: 59,
    });
  });

  it("keeps AM hours other than 12 as-is", () => {
    expect(convertTimeTo24Hour({ hours: 9, minutes: 15, period: "AM" })).toEqual({
      hours: 9,
      minutes: 15,
    });
  });

  it("maps 12 AM to hour 0 and keeps 12 PM as 12", () => {
    expect(convertTimeTo24Hour({ hours: 12, minutes: 0, period: "AM" })).toEqual({
      hours: 0,
      minutes: 0,
    });
    expect(convertTimeTo24Hour({ hours: 12, minutes: 0, period: "PM" })).toEqual({
      hours: 12,
      minutes: 0,
    });
  });

  it("round-trips with formatTimeComponentsTo12Hour", () => {
    for (const [hours, minutes] of [
      [14, 30],
      [0, 5],
      [12, 0],
    ] as const) {
      const match = /^(\d+):(\d+) (AM|PM)$/.exec(
        formatTimeComponentsTo12Hour({ hours, minutes }),
      );
      const period = match?.[3] === "AM" ? "AM" : "PM";
      expect(
        convertTimeTo24Hour({
          hours: Number(match?.[1]),
          minutes: Number(match?.[2]),
          period,
        }),
      ).toEqual({ hours, minutes });
    }
  });

  it("reads the period in any case", () => {
    expect(convertTimeTo24Hour({ hours: 2, minutes: 30, period: "pm" })).toEqual({
      hours: 14,
      minutes: 30,
    });
    expect(convertTimeTo24Hour({ hours: 12, minutes: 15, period: "am" })).toEqual({
      hours: 0,
      minutes: 15,
    });
  });

  // 13 PM used to become hour 25; then NaN fields that had to be checked one by one.
  it("returns null for hours outside 1–12 or minutes outside 0–59", () => {
    const invalid: Array<[number, number]> = [
      [13, 0],
      [0, 0],
      [-1, 0],
      [9.5, 0],
      [Number.NaN, 0],
      [9, 60],
      [9, -1],
      [9, 5.5],
      [9, Number.NaN],
    ];
    for (const [hours, minutes] of invalid) {
      expect(convertTimeTo24Hour({ hours, minutes, period: "PM" })).toBeNull();
    }
  });

  it("returns null for a period that isn't AM or PM, or a null argument", () => {
    // @ts-expect-error -- a JavaScript caller can pass any string
    expect(convertTimeTo24Hour({ hours: 9, minutes: 0, period: "XM" })).toBeNull();
    // @ts-expect-error -- a JavaScript caller can pass null
    expect(convertTimeTo24Hour(null)).toBeNull();
  });
});
