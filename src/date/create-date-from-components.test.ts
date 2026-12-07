import { describe, expect, it } from "vitest";
import { createDateFromComponents } from "./index.js";

describe("createDateFromComponents", () => {
  it("builds a local Date from a 1-indexed month", () => {
    const date = createDateFromComponents({ year: 2024, month: 1, day: 15 });
    expect([date.getFullYear(), date.getMonth(), date.getDate()]).toEqual([2024, 0, 15]);
  });

  it("starts at local midnight", () => {
    const date = createDateFromComponents({ year: 2024, month: 6, day: 1 });
    expect([date.getHours(), date.getMinutes()]).toEqual([0, 0]);
  });

  it("handles December without off-by-one", () => {
    expect(createDateFromComponents({ year: 2024, month: 12, day: 31 }).getMonth()).toBe(
      11,
    );
  });

  it("rolls over out-of-range days, per Date semantics", () => {
    const date = createDateFromComponents({ year: 2023, month: 2, day: 30 });
    expect([date.getMonth(), date.getDate()]).toEqual([2, 2]);
  });

  it("keeps years below 100 instead of reading them as 19xx", () => {
    const date = createDateFromComponents({ year: 99, month: 1, day: 1 });
    expect([date.getFullYear(), date.getMonth(), date.getDate()]).toEqual([99, 0, 1]);
    expect(date.getHours()).toBe(0);
  });

  it("returns an Invalid Date when a component isn't a finite number", () => {
    expect(
      createDateFromComponents({ year: 2024, month: Number.NaN, day: 1 }).getTime(),
    ).toBeNaN();
    expect(
      createDateFromComponents({
        year: Number.POSITIVE_INFINITY,
        month: 1,
        day: 1,
      }).getTime(),
    ).toBeNaN();
  });
});
