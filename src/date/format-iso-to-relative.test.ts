import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { formatIsoToRelative } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 12, 0, 0));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("formatIsoToRelative", () => {
  it("formats past and future through Intl", () => {
    expect(
      formatIsoToRelative(new Date(2024, 0, 15, 10).toISOString(), { locale: "en" }),
    ).toBe("2 hours ago");
    expect(
      formatIsoToRelative(new Date(2024, 0, 18, 12).toISOString(), { locale: "en" }),
    ).toBe("in 3 days");
  });

  it("localises through the locale argument", () => {
    expect(
      formatIsoToRelative(new Date(2024, 0, 15, 10).toISOString(), { locale: "fr" }),
    ).toBe("il y a 2 heures");
  });

  it("returns an empty string for invalid or empty input", () => {
    expect(formatIsoToRelative("junk")).toBe("");
    expect(formatIsoToRelative("")).toBe("");
  });

  it("counts a bare YYYY-MM-DD from local midnight", () => {
    expect(formatIsoToRelative("2024-01-15", { locale: "en" })).toBe("12 hours ago");
  });

  it("returns an empty string for null and non-ISO strings", () => {
    expect(formatIsoToRelative(null)).toBe("");
    expect(formatIsoToRelative("Thu Jan 15 2024", { locale: "en" })).toBe("");
  });

  it("falls back to the runtime locale for an invalid one and reads null options", () => {
    expect(formatIsoToRelative("2024-01-15", { locale: "xx-invalid!!" })).toBe(
      formatIsoToRelative("2024-01-15"),
    );
    expect(formatIsoToRelative("2024-01-15", null)).toBe(
      formatIsoToRelative("2024-01-15"),
    );
  });

  it("carries a rounded value up to the next unit", () => {
    expect(
      formatIsoToRelative(new Date(Date.now() - 59_600).toISOString(), { locale: "en" }),
    ).toBe("1 minute ago");
  });
});
