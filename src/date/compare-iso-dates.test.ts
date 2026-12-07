import { describe, expect, it } from "vitest";
import { compareIsoDates } from "./index.js";

describe("compareIsoDates", () => {
  it("orders earlier before later", () => {
    expect(compareIsoDates("2024-01-15", "2024-01-16")).toBe(-1);
    expect(compareIsoDates("2024-01-16", "2024-01-15")).toBe(1);
  });

  it("returns 0 for the same instant", () => {
    expect(compareIsoDates("2024-01-15T10:00:00.000Z", "2024-01-15T10:00:00.000Z")).toBe(
      0,
    );
  });

  it("compares full timestamps, not just dates", () => {
    expect(compareIsoDates("2024-01-15T10:00:00.000Z", "2024-01-15T11:00:00.000Z")).toBe(
      -1,
    );
  });

  it("works as an Array.prototype.sort comparator", () => {
    const dates = ["2024-03-01", "2024-01-01", "2024-02-01"];
    expect([...dates].sort(compareIsoDates)).toEqual([
      "2024-01-01",
      "2024-02-01",
      "2024-03-01",
    ]);
  });

  it("reads a bare YYYY-MM-DD as local midnight against a local date-time", () => {
    expect(compareIsoDates("2024-01-15", "2024-01-14T22:00:00")).toBe(1);
    expect(compareIsoDates("2024-01-15", "2024-01-15T00:00:00")).toBe(0);
  });

  // Returning 0 for these left them wherever they started, so a sort silently failed.
  it("sorts non-ISO strings and null last, and treats two of them as equal", () => {
    expect(compareIsoDates("1", "2024-01-01")).toBe(1);
    expect(compareIsoDates("2024-01-01", null)).toBe(-1);
    expect(compareIsoDates("junk", undefined)).toBe(0);
    expect(["junk", "2024-02-01", null, "2024-01-01"].sort(compareIsoDates)).toEqual([
      "2024-01-01",
      "2024-02-01",
      "junk",
      null,
    ]);
  });
});
