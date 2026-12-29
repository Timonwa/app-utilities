import { describe, expect, it } from "vitest";
import { DAYS_PER_WEEK, MILLIS_PER_DAY, MILLIS_PER_WEEK } from "./index.js";

describe("days constants", () => {
  it("holds the exact unit value", () => {
    expect(DAYS_PER_WEEK).toBe(7);
  });

  it("agrees with the millis constants", () => {
    expect(DAYS_PER_WEEK * MILLIS_PER_DAY).toBe(MILLIS_PER_WEEK);
  });
});
