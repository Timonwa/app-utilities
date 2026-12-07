import { describe, expect, it } from "vitest";
import { isValidIsoDate } from "./index.js";

describe("isValidIsoDate", () => {
  it("accepts a real YYYY-MM-DD and rejects other date formats", () => {
    expect(isValidIsoDate("2024-01-15")).toBe(true);
    expect(isValidIsoDate("15/01/2024")).toBe(false);
  });

  it("rejects a month that cannot exist", () => {
    expect(isValidIsoDate("2024-13-01")).toBe(false);
  });

  it("rejects datetimes and unpadded dates — the shape is strict", () => {
    expect(isValidIsoDate("2024-01-15T10:00:00Z")).toBe(false);
    expect(isValidIsoDate("2024-1-5")).toBe(false);
  });

  it("accepts a leap day", () => {
    expect(isValidIsoDate("2024-02-29")).toBe(true);
  });

  it("rejects a day that does not exist in its month", () => {
    expect(isValidIsoDate("2024-02-31")).toBe(false);
    expect(isValidIsoDate("2023-02-29")).toBe(false);
  });

  // `/regex/.test(null)` read null as the string "null".
  it("returns false for null and undefined", () => {
    expect(isValidIsoDate(null)).toBe(false);
    expect(isValidIsoDate(undefined)).toBe(false);
  });
});
