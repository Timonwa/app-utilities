import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isIsoDateInFuture } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("isIsoDateInFuture", () => {
  it("returns true strictly after now", () => {
    expect(isIsoDateInFuture("2024-01-15T12:00:01.000Z")).toBe(true);
  });

  it("returns false for now itself and the past", () => {
    expect(isIsoDateInFuture("2024-01-15T12:00:00.000Z")).toBe(false);
    expect(isIsoDateInFuture("2024-01-15T11:59:59.000Z")).toBe(false);
  });

  it("returns false for garbage input", () => {
    expect(isIsoDateInFuture("junk")).toBe(false);
  });

  it("reads a bare YYYY-MM-DD as local midnight", () => {
    vi.setSystemTime(new Date(2024, 0, 14, 20, 0));
    expect(isIsoDateInFuture("2024-01-15")).toBe(true);
    vi.setSystemTime(new Date(2024, 0, 15, 0, 30));
    expect(isIsoDateInFuture("2024-01-15")).toBe(false);
  });

  it("returns false for null and strings Date would guess at", () => {
    expect(isIsoDateInFuture(null)).toBe(false);
    expect(isIsoDateInFuture("1")).toBe(false);
    expect(isIsoDateInFuture("Thu Jan 15 2099")).toBe(false);
  });
});
