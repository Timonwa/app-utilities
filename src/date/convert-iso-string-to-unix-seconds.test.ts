import { describe, expect, it } from "vitest";
import {
  convertIsoStringToMillis,
  convertIsoStringToUnixSeconds,
  convertUnixSecondsToIsoString,
} from "./index.js";

describe("convertIsoStringToUnixSeconds", () => {
  it("converts against the epoch exactly", () => {
    expect(convertIsoStringToUnixSeconds("1970-01-01T00:00:01.000Z")).toBe(1);
    expect(convertIsoStringToUnixSeconds("1970-01-01T00:00:00.000Z")).toBe(0);
    expect(convertIsoStringToUnixSeconds("1969-12-31T23:59:59.000Z")).toBe(-1);
  });

  it("keeps milliseconds as a fraction and applies an offset", () => {
    expect(convertIsoStringToUnixSeconds("2024-01-15T00:00:00.123Z")).toBe(
      1_705_276_800.123,
    );
    expect(convertIsoStringToUnixSeconds("2024-01-15T01:00:00+01:00")).toBe(
      1_705_276_800,
    );
  });

  it("round-trips with convertUnixSecondsToIsoString", () => {
    const iso = "2038-03-10T14:17:42.925Z";
    expect(convertUnixSecondsToIsoString(convertIsoStringToUnixSeconds(iso))).toBe(iso);
  });

  it("reads date-only strings as LOCAL midnight", () => {
    expect(convertIsoStringToUnixSeconds("2024-01-15")).toBe(
      new Date(2024, 0, 15).getTime() / 1000,
    );
  });

  it("agrees with convertIsoStringToMillis on every input", () => {
    for (const input of ["2024-01-15T10:30", "20240115T103000Z", "2024-02-31", "1", ""]) {
      const millis = convertIsoStringToMillis(input);
      expect(convertIsoStringToUnixSeconds(input), input).toBe(
        millis === null ? null : millis / 1000,
      );
    }
  });

  it("returns null, not NaN, for garbage, null and undefined", () => {
    expect(convertIsoStringToUnixSeconds("not a date")).toBeNull();
    expect(convertIsoStringToUnixSeconds("2024-02-31")).toBeNull();
    expect(convertIsoStringToUnixSeconds(null)).toBeNull();
    expect(convertIsoStringToUnixSeconds(undefined)).toBeNull();
  });

  it("reads a pathological string in linear time", () => {
    expect(
      convertIsoStringToUnixSeconds(`2024-01-15T10:30:00.${"1".repeat(200_000)}`),
    ).toBeNull();
  });
});
