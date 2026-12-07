import { describe, expect, it } from "vitest";
import { isIsoDateAfter, isIsoDateBefore } from "./index.js";

describe("isIsoDateAfter", () => {
  it("returns true only when the first is strictly later", () => {
    expect(isIsoDateAfter("2024-01-16", "2024-01-15")).toBe(true);
    expect(isIsoDateAfter("2024-01-15", "2024-01-16")).toBe(false);
  });

  it("returns false for equal instants", () => {
    expect(isIsoDateAfter("2024-01-15T10:00:00.000Z", "2024-01-15T10:00:00.000Z")).toBe(
      false,
    );
  });

  it("mirrors isIsoDateBefore", () => {
    expect(isIsoDateBefore("2024-01-15", "2024-01-16")).toBe(true);
    expect(isIsoDateAfter("2024-01-16", "2024-01-15")).toBe(true);
  });

  it("reads a bare YYYY-MM-DD as local midnight against a local date-time", () => {
    expect(isIsoDateAfter("2024-01-15", "2024-01-14T22:00:00")).toBe(true);
  });

  it("returns false when either side is null or not ISO", () => {
    expect(isIsoDateAfter("2024-01-01", "1")).toBe(false);
    expect(isIsoDateAfter(null, "2024-01-01")).toBe(false);
  });

  it("returns false when either side is null rather than reading it as the epoch", () => {
    expect(isIsoDateAfter("2024-01-01", null)).toBe(false);
    expect(isIsoDateAfter(undefined, "2024-01-01")).toBe(false);
  });
});
