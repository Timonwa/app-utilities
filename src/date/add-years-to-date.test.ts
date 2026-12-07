import { describe, expect, it } from "vitest";
import { addYearsToDate, formatDateToIsoDate } from "./index.js";

describe("addYearsToDate", () => {
  it("clamps Feb 29 + 1 year to Feb 28", () => {
    expect(formatDateToIsoDate(addYearsToDate(new Date(2024, 1, 29), 1))).toBe(
      "2025-02-28",
    );
  });

  it("passes ordinary dates through unclamped", () => {
    expect(formatDateToIsoDate(addYearsToDate(new Date(2024, 0, 15), 1))).toBe(
      "2025-01-15",
    );
  });

  it("clamps going backwards from a leap day", () => {
    expect(formatDateToIsoDate(addYearsToDate(new Date(2024, 1, 29), -1))).toBe(
      "2023-02-28",
    );
  });

  it("returns an Invalid Date for null and undefined instead of reading the epoch", () => {
    expect(Number.isNaN(addYearsToDate(null, 1).getTime())).toBe(true);
    expect(Number.isNaN(addYearsToDate(undefined, 1).getTime())).toBe(true);
  });
});
