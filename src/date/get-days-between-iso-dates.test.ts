import { describe, expect, it } from "vitest";
import { getDaysBetweenIsoDates } from "./index.js";

describe("getDaysBetweenIsoDates", () => {
  it("counts whole calendar days between two ISO dates", () => {
    expect(getDaysBetweenIsoDates("2024-01-15", "2024-01-20")).toBe(5);
  });

  it("is always positive regardless of argument order", () => {
    expect(getDaysBetweenIsoDates("2024-01-20", "2024-01-15")).toBe(5);
  });

  it("returns zero for the same day", () => {
    expect(getDaysBetweenIsoDates("2024-01-15", "2024-01-15")).toBe(0);
  });

  it("counts across the leap day", () => {
    expect(getDaysBetweenIsoDates("2024-02-28", "2024-03-01")).toBe(2);
  });

  it("reads a bare YYYY-MM-DD as that local calendar day", () => {
    expect(getDaysBetweenIsoDates("2024-01-15", "2024-01-15T10:00:00")).toBe(0);
  });

  it("returns NaN when either side is null or not ISO", () => {
    expect(getDaysBetweenIsoDates("1", "2024-01-15")).toBeNaN();
    expect(getDaysBetweenIsoDates("2024-01-15", null)).toBeNaN();
  });
});
