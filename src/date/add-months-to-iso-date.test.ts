import { describe, expect, it } from "vitest";
import { addMonthsToISODate, addMonthsToMillis } from "./index.js";

describe("calendar arithmetic clamps instead of overflowing", () => {
  it("works identically through the ISO and millis representations", () => {
    // Built from and read back as local components: the arithmetic is local-calendar,
    // so a fixed midnight-UTC string would land on the wrong day west of Greenwich.
    const jan31 = new Date(2024, 0, 31);
    const viaIso = new Date(addMonthsToISODate(jan31.toISOString(), 1));
    expect([viaIso.getMonth(), viaIso.getDate()]).toEqual([1, 29]);
    const clamped = new Date(addMonthsToMillis(jan31.getTime(), 1));
    expect(clamped.getDate()).toBe(29);
  });

  it("lands on the same day the next month for mid-month dates", () => {
    // Date-prefix assertion: a DST change between the months can shift the hour.
    expect(addMonthsToISODate("2024-01-15T12:00:00.000Z", 1)).toContain("2024-02-15");
  });

  it("subtracts with a negative amount", () => {
    expect(addMonthsToISODate("2024-03-15T12:00:00.000Z", -1)).toContain("2024-02-15");
  });

  // Without a zone, Jan 31 03:00 UTC is Jan 30 in New York and landed on Mar 1 there.
  it("gives the same instant on every runtime when a timeZone is passed", () => {
    expect(addMonthsToISODate("2024-01-31T03:00:00.000Z", 1, { timeZone: "UTC" })).toBe(
      "2024-02-29T03:00:00.000Z",
    );
    expect(
      addMonthsToISODate("2024-01-31T17:00:00.000Z", 1, { timeZone: "America/New_York" }),
    ).toBe("2024-02-29T17:00:00.000Z");
    expect(
      addMonthsToISODate("2024-01-31T20:00:00.000Z", 1, { timeZone: "Asia/Tokyo" }),
    ).toBe("2024-02-29T20:00:00.000Z");
  });

  it("keeps the zone's wall-clock time across a DST change", () => {
    const options = { timeZone: "America/New_York" };
    expect(addMonthsToISODate("2026-02-15T17:00:00.000Z", 1, options)).toBe(
      "2026-03-15T16:00:00.000Z",
    );
  });

  it("moves a skipped wall time forward by the gap and takes the earlier repeated one", () => {
    const options = { timeZone: "America/New_York" };
    // 02:30 on Mar 8 2026 doesn't exist in New York; it becomes 03:30 EDT.
    expect(addMonthsToISODate("2026-02-08T07:30:00.000Z", 1, options)).toBe(
      "2026-03-08T07:30:00.000Z",
    );
    // 01:30 on Nov 1 2026 happens twice; the EDT one comes first.
    expect(addMonthsToISODate("2026-10-01T05:30:00.000Z", 1, options)).toBe(
      "2026-11-01T05:30:00.000Z",
    );
  });

  it("crosses year boundaries and keeps the milliseconds", () => {
    expect(addMonthsToISODate("2024-11-30T12:00:00.123Z", 3, { timeZone: "UTC" })).toBe(
      "2025-02-28T12:00:00.123Z",
    );
  });

  it("returns an empty string for an unknown zone, null or a non-ISO string", () => {
    expect(
      addMonthsToISODate("2024-01-15T12:00:00.000Z", 1, { timeZone: "Mars/Olympus" }),
    ).toBe("");
    expect(addMonthsToISODate(null, 1)).toBe("");
    expect(addMonthsToISODate("junk", 1, { timeZone: "UTC" })).toBe("");
  });
});
