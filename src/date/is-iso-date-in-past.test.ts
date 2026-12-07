import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isIsoDateInPast } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-01-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("isIsoDateInPast", () => {
  it("returns true strictly before now", () => {
    expect(isIsoDateInPast("2024-01-15T11:59:59.000Z")).toBe(true);
  });

  it("returns false for now itself and the future", () => {
    expect(isIsoDateInPast("2024-01-15T12:00:00.000Z")).toBe(false);
    expect(isIsoDateInPast("2024-01-15T12:00:01.000Z")).toBe(false);
  });

  it("returns false for garbage input", () => {
    expect(isIsoDateInPast("junk")).toBe(false);
  });

  it("reads a bare YYYY-MM-DD as local midnight", () => {
    vi.setSystemTime(new Date(2024, 0, 14, 20, 0));
    expect(isIsoDateInPast("2024-01-15")).toBe(false);
    vi.setSystemTime(new Date(2024, 0, 15, 0, 30));
    expect(isIsoDateInPast("2024-01-15")).toBe(true);
  });

  it("returns false for null and strings Date would guess at", () => {
    expect(isIsoDateInPast(null)).toBe(false);
    expect(isIsoDateInPast("1")).toBe(false);
    expect(isIsoDateInPast("Thu Jan 15 2024")).toBe(false);
  });
});
