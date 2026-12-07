import { describe, expect, it } from "vitest";
import { isIsoDateBefore } from "./index.js";

describe("isIsoDateBefore", () => {
  it("returns true only when the first is strictly earlier", () => {
    expect(isIsoDateBefore("2024-01-15", "2024-01-16")).toBe(true);
    expect(isIsoDateBefore("2024-01-16", "2024-01-15")).toBe(false);
  });

  it("returns false for equal instants", () => {
    expect(isIsoDateBefore("2024-01-15T10:00:00.000Z", "2024-01-15T10:00:00.000Z")).toBe(
      false,
    );
  });

  it("compares full timestamps within a day", () => {
    expect(isIsoDateBefore("2024-01-15T09:00:00.000Z", "2024-01-15T10:00:00.000Z")).toBe(
      true,
    );
  });

  it("reads a bare YYYY-MM-DD as local midnight against a local date-time", () => {
    expect(isIsoDateBefore("2024-01-14T22:00:00", "2024-01-15")).toBe(true);
  });

  it("returns false when either side is null or not ISO", () => {
    expect(isIsoDateBefore("1", "2024-01-01")).toBe(false);
    expect(isIsoDateBefore(null, "2024-01-01")).toBe(false);
    expect(isIsoDateBefore("2024-01-01", undefined)).toBe(false);
  });
});
