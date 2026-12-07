import { describe, expect, it } from "vitest";
import { parseDateTimeLocal } from "./index.js";

const parseToIsoString = (
  value: string,
  timeZone: string,
  ambiguous?: "earlier" | "later" | "reject",
) => parseDateTimeLocal(value, { timeZone, ambiguous })?.toISOString() ?? null;

describe("parseDateTimeLocal", () => {
  it("reads wall-clock time in the given zone", () => {
    expect(parseToIsoString("2026-03-08T14:30", "Africa/Lagos")).toBe(
      "2026-03-08T13:30:00.000Z",
    );
    expect(parseToIsoString("2026-01-15T09:00", "America/New_York")).toBe(
      "2026-01-15T14:00:00.000Z",
    );
    expect(parseToIsoString("2026-07-15T09:00", "America/New_York")).toBe(
      "2026-07-15T13:00:00.000Z",
    );
    expect(parseToIsoString("2026-01-15T09:00", "Asia/Kathmandu")).toBe(
      "2026-01-15T03:15:00.000Z",
    );
  });

  it("accepts seconds, milliseconds and a space separator", () => {
    expect(parseToIsoString("2026-01-15T09:00:05", "UTC")).toBe(
      "2026-01-15T09:00:05.000Z",
    );
    expect(parseToIsoString("2026-01-15T09:00:05.5", "UTC")).toBe(
      "2026-01-15T09:00:05.500Z",
    );
    expect(parseToIsoString("2026-01-15 09:00", "UTC")).toBe("2026-01-15T09:00:00.000Z");
  });

  it("returns null for a time a DST jump skips", () => {
    expect(parseToIsoString("2026-03-08T02:30", "America/New_York")).toBeNull();
  });

  it("rejects a time a DST fall-back repeats unless told which instant", () => {
    expect(parseToIsoString("2026-11-01T01:30", "America/New_York")).toBeNull();
    expect(parseToIsoString("2026-11-01T01:30", "America/New_York", "earlier")).toBe(
      "2026-11-01T05:30:00.000Z",
    );
    expect(parseToIsoString("2026-11-01T01:30", "America/New_York", "later")).toBe(
      "2026-11-01T06:30:00.000Z",
    );
  });

  it("keeps years below 100 instead of reading them as 19xx", () => {
    expect(parseToIsoString("0099-06-01T00:00", "UTC")).toBe("0099-06-01T00:00:00.000Z");
  });

  it("rejects malformed and impossible values", () => {
    for (const value of [
      "",
      "2026-02-30T10:00",
      "2026-02-29T10:00",
      "2026-13-01T10:00",
      "2026-01-01T24:00",
      "2026-01-01T10:60",
      "2026-01-01",
      "0000-01-01T00:00",
      " 2026-01-01T10:00",
      "2026-01-01T10:00Z",
    ]) {
      expect(parseToIsoString(value, "UTC"), value).toBeNull();
    }
    expect(parseToIsoString("2028-02-29T10:00", "UTC")).toBe("2028-02-29T10:00:00.000Z");
  });

  it("returns null for an unknown or missing zone", () => {
    expect(parseToIsoString("2026-01-15T09:00", "Mars/Olympus")).toBeNull();
    expect(parseDateTimeLocal("2026-01-15T09:00", undefined as never)).toBeNull();
    expect(parseDateTimeLocal(null as unknown as string, { timeZone: "UTC" })).toBeNull();
  });
});
