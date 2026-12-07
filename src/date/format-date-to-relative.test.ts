import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { formatDateToRelative } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2024-06-15T12:00:00.000Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

const ago = (millis: number) => new Date(Date.now() - millis);

describe("formatDateToRelative", () => {
  it("formats past and future instants", () => {
    expect(formatDateToRelative(ago(7_200_000), "en")).toBe("2 hours ago");
    expect(formatDateToRelative(ago(-7_200_000), "en")).toBe("in 2 hours");
  });

  it("uses named phrases where numeric: auto has them", () => {
    expect(formatDateToRelative(ago(86_400_000), "en")).toBe("yesterday");
    expect(formatDateToRelative(new Date(Date.now()), "en")).toBe("now");
  });

  it("climbs the unit ladder to weeks", () => {
    expect(formatDateToRelative(ago(14 * 86_400_000), "en")).toBe("2 weeks ago");
  });

  it("localises through the locale argument", () => {
    expect(formatDateToRelative(ago(7_200_000), "fr")).toBe("il y a 2 heures");
  });

  it("returns an empty string for an invalid date, null or an invalid locale", () => {
    expect(formatDateToRelative(new Date(Number.NaN), "en")).toBe("");
    expect(formatDateToRelative(null, "en")).toBe("");
    expect(formatDateToRelative(ago(0), "en_US")).toBe("");
  });

  // Rounding used to run after the unit was chosen: "60 seconds ago", "24 hours ago".
  it("carries a rounded value that fills its unit up to the next unit", () => {
    expect(formatDateToRelative(ago(59_600), "en")).toBe("1 minute ago");
    expect(formatDateToRelative(ago(59.6 * 60_000), "en")).toBe("1 hour ago");
    expect(formatDateToRelative(ago(23.6 * 3_600_000), "en")).toBe("yesterday");
    expect(formatDateToRelative(ago(6.6 * 86_400_000), "en")).toBe("last week");
    expect(formatDateToRelative(ago(11.6 * 4.34524 * 7 * 86_400_000), "en")).toBe(
      "last year",
    );
    expect(formatDateToRelative(ago(-59_600), "en")).toBe("in 1 minute");
  });

  it("keeps a value that rounds below the unit's size in that unit", () => {
    expect(formatDateToRelative(ago(59_400), "en")).toBe("59 seconds ago");
    expect(formatDateToRelative(ago(22.6 * 3_600_000), "en")).toBe("23 hours ago");
  });
});
