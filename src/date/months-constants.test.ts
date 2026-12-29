import { describe, expect, it } from "vitest";
import { addMonthsToIsoDate, addYearsToIsoDate, MONTHS_PER_YEAR } from "./index.js";

describe("months constants", () => {
  it("holds the exact unit value", () => {
    expect(MONTHS_PER_YEAR).toBe(12);
  });

  it("agrees with the calendar helpers", () => {
    expect(addMonthsToIsoDate("2024-01-15", MONTHS_PER_YEAR)).toBe(
      addYearsToIsoDate("2024-01-15", 1),
    );
  });
});
