import { describe, expect, it } from "vitest";
import {
  HOURS_PER_DAY,
  HOURS_PER_WEEK,
  MILLIS_PER_DAY,
  MILLIS_PER_HOUR,
  MILLIS_PER_WEEK,
} from "./index.js";

describe("hours constants", () => {
  it("holds the exact unit values", () => {
    expect(HOURS_PER_DAY).toBe(24);
    expect(HOURS_PER_WEEK).toBe(168);
  });

  it("agrees with the millis constants", () => {
    expect(HOURS_PER_DAY * MILLIS_PER_HOUR).toBe(MILLIS_PER_DAY);
    expect(HOURS_PER_WEEK * MILLIS_PER_HOUR).toBe(MILLIS_PER_WEEK);
  });
});
