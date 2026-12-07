import { describe, expect, it } from "vitest";
import {
  convertISOStringToDate,
  convertISOStringToMillis,
  convertMillisToISOString,
} from "./index.js";

describe("the conversion matrix is closed", () => {
  it("round-trips ISO → millis → ISO", () => {
    const iso = "2024-01-15T10:30:00.000Z";
    expect(convertMillisToISOString(convertISOStringToMillis(iso) as number)).toBe(iso);
  });

  it("returns null, not NaN, for garbage", () => {
    expect(convertISOStringToMillis("not a date")).toBeNull();
  });

  it("converts against the epoch exactly", () => {
    expect(convertISOStringToMillis("1970-01-01T00:00:01.000Z")).toBe(1000);
  });

  // Was UTC midnight, five hours off convertISOStringToDate in New York (review D7).
  it("reads date-only strings as LOCAL midnight, agreeing with convertISOStringToDate", () => {
    expect(convertISOStringToMillis("2024-01-15")).toBe(new Date(2024, 0, 15).getTime());
  });

  it("returns null for an empty string", () => {
    expect(convertISOStringToMillis("")).toBeNull();
  });

  it("returns null for null and non-ISO strings instead of guessing", () => {
    expect(convertISOStringToMillis(null)).toBeNull();
    expect(convertISOStringToMillis(undefined)).toBeNull();
    expect(convertISOStringToMillis("1")).toBeNull();
    expect(convertISOStringToMillis("March 7")).toBeNull();
    expect(convertISOStringToMillis("Thu Jan 15 2024")).toBeNull();
    expect(convertISOStringToMillis("Mon, 15 Jan 2024 10:30:00 GMT")).toBeNull();
  });

  it("returns null for impossible calendar dates and times", () => {
    expect(convertISOStringToMillis("2024-02-31")).toBeNull();
    expect(convertISOStringToMillis("2024-02-31T10:00:00Z")).toBeNull();
    expect(convertISOStringToMillis("2023-02-29")).toBeNull();
    expect(convertISOStringToMillis("2024-01-15T10:00:00+25:00")).toBeNull();
  });

  it("applies a numeric offset and keeps the first three fraction digits", () => {
    expect(convertISOStringToMillis("2024-01-15T10:30:00+01:00")).toBe(
      Date.UTC(2024, 0, 15, 9, 30),
    );
    expect(convertISOStringToMillis("2024-01-15T10:30:00.123456Z")).toBe(
      Date.UTC(2024, 0, 15, 10, 30, 0, 123),
    );
  });

  it("reads a date-time without an offset as local time", () => {
    expect(convertISOStringToMillis("2024-01-15T10:30:00")).toBe(
      new Date(2024, 0, 15, 10, 30).getTime(),
    );
  });

  it("agrees with convertISOStringToDate on every input", () => {
    for (const input of [
      "2024-01-15",
      "2024-01-15T10:30",
      "2024-01-15T10:30:00Z",
      "1",
      "",
    ]) {
      expect(convertISOStringToMillis(input) ?? Number.NaN).toBe(
        convertISOStringToDate(input).getTime(),
      );
    }
  });

  it("reads a pathological string in linear time", () => {
    expect(
      convertISOStringToMillis(`2024-01-15T10:30:00.${"1".repeat(200_000)}`),
    ).toBeNull();
    expect(convertISOStringToMillis("2".repeat(200_000))).toBeNull();
  });

  it("reads the other ISO 8601 forms as local dates, exactly like convertISOStringToDate", () => {
    const jan15 = new Date(2024, 0, 15).getTime();
    for (const input of ["20240115", "2024-W03-1", "2024W031", "2024-015", "2024015"]) {
      expect(convertISOStringToMillis(input)).toBe(jan15);
      expect(convertISOStringToDate(input).getTime()).toBe(jan15);
    }
    expect(convertISOStringToMillis("2024-01")).toBe(new Date(2024, 0, 1).getTime());
    expect(convertISOStringToDate("2024-01").getTime()).toBe(
      new Date(2024, 0, 1).getTime(),
    );
  });

  it("reads reduced times, basic times and ±HH or ±HHmm offsets", () => {
    expect(convertISOStringToMillis("2024-01-15T10")).toBe(
      new Date(2024, 0, 15, 10).getTime(),
    );
    expect(convertISOStringToMillis("20240115T103000Z")).toBe(
      Date.UTC(2024, 0, 15, 10, 30),
    );
    expect(convertISOStringToMillis("2024-01-15T10:30:00+0100")).toBe(
      Date.UTC(2024, 0, 15, 9, 30),
    );
    expect(convertISOStringToMillis("2024-01-15T10:30:00+01")).toBe(
      Date.UTC(2024, 0, 15, 9, 30),
    );
  });

  it("reads 24:00 as the end of the day, as ISO 8601 allows", () => {
    expect(convertISOStringToMillis("2024-01-15T24:00:00Z")).toBe(Date.UTC(2024, 0, 16));
  });

  it("rejects impossible dates in the other forms instead of rolling them over", () => {
    expect(convertISOStringToMillis("20240231")).toBeNull();
    expect(convertISOStringToMillis("2023-366")).toBeNull();
    expect(convertISOStringToMillis("2024-W54-1")).toBeNull();
    expect(convertISOStringToMillis("2024-13")).toBeNull();
  });

  it("rejects a malformed offset or a dangling T instead of reading it as UTC", () => {
    expect(convertISOStringToMillis("2024-01-15T10:30:00+1111111")).toBeNull();
    expect(convertISOStringToMillis("2024-01-15T10:30:00Zjunk")).toBeNull();
    expect(convertISOStringToMillis("2024-01-15T10:30:00+1")).toBeNull();
    expect(convertISOStringToMillis("2024-01-15T10:30:00+99")).toBeNull();
    expect(convertISOStringToMillis("2024-01-15T")).toBeNull();
  });
});
