import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { formatDateToRelativeShort } from "./index.js";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 12, 0, 0));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("formatDateToRelativeShort", () => {
  it("formats past instants compactly per unit", () => {
    expect(formatDateToRelativeShort(new Date(2024, 0, 15, 11, 55))).toBe("5m ago");
    expect(formatDateToRelativeShort(new Date(2024, 0, 15, 10, 0))).toBe("2h ago");
    expect(formatDateToRelativeShort(new Date(2024, 0, 12, 12, 0))).toBe("3d ago");
  });

  it("formats future instants with the in prefix", () => {
    expect(formatDateToRelativeShort(new Date(2024, 0, 18, 12))).toBe("in 3d");
  });

  it("uses seconds for the immediate past", () => {
    expect(formatDateToRelativeShort(new Date(2024, 0, 15, 11, 59, 50))).toBe("10s ago");
  });

  it("climbs to months and years", () => {
    expect(formatDateToRelativeShort(new Date(2023, 10, 15, 12))).toBe("2mo ago");
    expect(formatDateToRelativeShort(new Date(2021, 0, 15, 12))).toBe("3y ago");
  });

  it('returns an empty string for an invalid date or null, not "in NaNy"', () => {
    expect(formatDateToRelativeShort(new Date(Number.NaN))).toBe("");
    expect(formatDateToRelativeShort(null)).toBe("");
    expect(formatDateToRelativeShort(undefined)).toBe("");
  });

  it("carries a rounded value that fills its unit up to the next unit", () => {
    const ago = (millis: number) => new Date(Date.now() - millis);
    expect(formatDateToRelativeShort(ago(59_600))).toBe("1m ago");
    expect(formatDateToRelativeShort(ago(59.6 * 60_000))).toBe("1h ago");
    expect(formatDateToRelativeShort(ago(23.6 * 3_600_000))).toBe("1d ago");
    expect(formatDateToRelativeShort(ago(6.6 * 86_400_000))).toBe("1w ago");
    expect(formatDateToRelativeShort(ago(11.6 * 4.34524 * 7 * 86_400_000))).toBe(
      "1y ago",
    );
    expect(formatDateToRelativeShort(new Date(Date.now() + 59_600))).toBe("in 1m");
    expect(formatDateToRelativeShort(ago(59_400))).toBe("59s ago");
  });

  // Used to print "0s ago" at the current instant and "in 0s" just after it.
  it('returns "now" within half a second either side', () => {
    expect(formatDateToRelativeShort(new Date(Date.now()))).toBe("now");
    expect(formatDateToRelativeShort(new Date(Date.now() - 400))).toBe("now");
    expect(formatDateToRelativeShort(new Date(Date.now() + 400))).toBe("now");
    expect(formatDateToRelativeShort(new Date(Date.now() - 600))).toBe("1s ago");
  });
});
