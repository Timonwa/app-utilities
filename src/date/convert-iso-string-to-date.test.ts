import { describe, expect, it } from "vitest";
import { convertIsoStringToDate } from "./index.js";

describe("convertIsoStringToDate", () => {
  it("parses a full ISO string to the exact instant", () => {
    expect(convertIsoStringToDate("2024-01-15T10:30:00.000Z")?.getTime()).toBe(
      Date.UTC(2024, 0, 15, 10, 30),
    );
  });

  it("parses a date-only string as LOCAL midnight", () => {
    expect(convertIsoStringToDate("2024-01-15")?.getTime()).toBe(
      new Date(2024, 0, 15).getTime(),
    );
  });

  // Used to return an Invalid Date, which every caller had to remember to check.
  it("returns null for garbage rather than an Invalid Date", () => {
    expect(convertIsoStringToDate("not a date")).toBeNull();
    expect(convertIsoStringToDate("")).toBeNull();
  });

  it("returns null for null and non-ISO strings parseISO or Date would guess at", () => {
    expect(convertIsoStringToDate(null)).toBeNull();
    expect(convertIsoStringToDate(undefined)).toBeNull();
    expect(convertIsoStringToDate("Thu Jan 15 2024")).toBeNull();
    expect(convertIsoStringToDate("2024-02-31")).toBeNull();
  });

  it("keeps years below 100 instead of reading them as 19xx", () => {
    expect(convertIsoStringToDate("0099-01-15")?.getFullYear()).toBe(99);
  });

  it("reads basic, week, ordinal and year-month forms as local dates", () => {
    const jan15 = new Date(2024, 0, 15).getTime();
    expect(convertIsoStringToDate("20240115")?.getTime()).toBe(jan15);
    expect(convertIsoStringToDate("2024-W03-1")?.getTime()).toBe(jan15);
    expect(convertIsoStringToDate("2024-015")?.getTime()).toBe(jan15);
    expect(convertIsoStringToDate("2024-01")?.getTime()).toBe(
      new Date(2024, 0, 1).getTime(),
    );
  });
});
