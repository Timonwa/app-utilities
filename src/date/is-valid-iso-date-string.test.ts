import { describe, expect, it } from "vitest";
import { isValidISODateString } from "./index.js";

describe("isValidISODateString", () => {
  it("accepts parseable ISO date-time strings", () => {
    expect(isValidISODateString("2024-01-15T10:30:00.000Z")).toBe(true);
    expect(isValidISODateString("2024-01-15T10:30:00")).toBe(true);
  });

  it("rejects date-only strings — a date-time needs the T", () => {
    expect(isValidISODateString("2024-01-15")).toBe(false);
  });

  it("rejects unparseable strings", () => {
    expect(isValidISODateString("not a date")).toBe(false);
    expect(isValidISODateString("")).toBe(false);
    expect(isValidISODateString("2024-99-99T00:00:00.000Z")).toBe(false);
  });

  it("returns false for null and undefined instead of throwing", () => {
    expect(isValidISODateString(null)).toBe(false);
    expect(isValidISODateString(undefined)).toBe(false);
  });

  it("rejects other date formats that Date happens to parse", () => {
    expect(isValidISODateString("Thu Jan 15 2024")).toBe(false);
    expect(isValidISODateString("Mon, 15 Jan 2024 10:30:00 GMT")).toBe(false);
    expect(isValidISODateString("2024-01-15 10:30:00")).toBe(false);
  });

  it("rejects impossible calendar dates", () => {
    expect(isValidISODateString("2024-02-31T10:00:00Z")).toBe(false);
    expect(isValidISODateString("2023-02-29T10:00:00Z")).toBe(false);
  });

  it("accepts a numeric offset", () => {
    expect(isValidISODateString("2024-01-15T10:30:00+01:00")).toBe(true);
  });

  it("checks a pathological string in linear time", () => {
    expect(isValidISODateString(`2024-01-15T${"1".repeat(200_000)}`)).toBe(false);
  });

  it("accepts other ISO 8601 date-times and still rejects their bare dates", () => {
    expect(isValidISODateString("20240115T103000Z")).toBe(true);
    expect(isValidISODateString("2024-W03-1T10:30")).toBe(true);
    expect(isValidISODateString("2024-01-15T10:30:00+0100")).toBe(true);
    expect(isValidISODateString("20240115")).toBe(false);
    expect(isValidISODateString("2024-W03-1")).toBe(false);
  });
});
