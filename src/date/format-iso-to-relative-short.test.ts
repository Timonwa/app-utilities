import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubIntlWithout } from "./_test-helpers.js";
import { formatIsoToRelativeShort } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 12, 0, 0));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("formatIsoToRelativeShort", () => {
  it("formats past and future compactly", () => {
    expect(formatIsoToRelativeShort(new Date(2024, 0, 15, 11, 55).toISOString())).toBe(
      "5m ago",
    );
    expect(formatIsoToRelativeShort(new Date(2024, 0, 18, 12).toISOString())).toBe(
      "in 3d",
    );
  });

  it("returns an empty string for invalid or empty input", () => {
    expect(formatIsoToRelativeShort("not a date")).toBe("");
    expect(formatIsoToRelativeShort("")).toBe("");
  });

  it("counts a bare YYYY-MM-DD from local midnight", () => {
    expect(formatIsoToRelativeShort("2024-01-15")).toBe("12h ago");
  });

  it("returns an empty string for null and non-ISO strings", () => {
    expect(formatIsoToRelativeShort(null)).toBe("");
    expect(formatIsoToRelativeShort("1")).toBe("");
  });

  it("carries a rounded value up to the next unit", () => {
    expect(
      formatIsoToRelativeShort(new Date(Date.now() - 23.6 * 3_600_000).toISOString()),
    ).toBe("1d ago");
  });
  it("localizes through the locale option, falling back to English without Intl", () => {
    const iso = new Date(2024, 0, 15, 11, 55).toISOString();
    const narrow = new Intl.RelativeTimeFormat("de", {
      style: "narrow",
      numeric: "always",
    });
    expect(formatIsoToRelativeShort(iso, { locale: "de" })).toBe(
      narrow.format(-5, "minute"),
    );
    expect(formatIsoToRelativeShort(iso, null)).toBe("5m ago");
    stubIntlWithout("RelativeTimeFormat");
    try {
      expect(formatIsoToRelativeShort(iso, { locale: "de" })).toBe("5m ago");
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
