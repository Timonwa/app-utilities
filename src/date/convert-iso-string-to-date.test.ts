import { describe, expect, it } from "vitest";
import { convertISOStringToDate } from "./index.js";

describe("convertISOStringToDate", () => {
  it("parses a full ISO string to the exact instant", () => {
    expect(convertISOStringToDate("2024-01-15T10:30:00.000Z").getTime()).toBe(
      Date.UTC(2024, 0, 15, 10, 30),
    );
  });

  it("parses a date-only string as LOCAL midnight, per parseISO", () => {
    const date = convertISOStringToDate("2024-01-15");
    expect([date.getFullYear(), date.getMonth(), date.getDate()]).toEqual([2024, 0, 15]);
    expect(date.getHours()).toBe(0);
  });

  it("returns an Invalid Date for garbage rather than throwing", () => {
    expect(convertISOStringToDate("not a date").getTime()).toBeNaN();
    expect(convertISOStringToDate("").getTime()).toBeNaN();
  });

  it("returns an Invalid Date for null and non-ISO strings parseISO or Date would guess at", () => {
    expect(convertISOStringToDate(null).getTime()).toBeNaN();
    expect(convertISOStringToDate("Thu Jan 15 2024").getTime()).toBeNaN();
    expect(convertISOStringToDate("2024-02-31").getTime()).toBeNaN();
  });

  it("keeps years below 100 instead of reading them as 19xx", () => {
    expect(convertISOStringToDate("0099-01-15").getFullYear()).toBe(99);
  });

  it("reads basic, week, ordinal and year-month forms as local dates", () => {
    const jan15 = new Date(2024, 0, 15).getTime();
    expect(convertISOStringToDate("20240115").getTime()).toBe(jan15);
    expect(convertISOStringToDate("2024-W03-1").getTime()).toBe(jan15);
    expect(convertISOStringToDate("2024-015").getTime()).toBe(jan15);
    expect(convertISOStringToDate("2024-01").getTime()).toBe(
      new Date(2024, 0, 1).getTime(),
    );
  });
});
