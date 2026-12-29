import { describe, expect, it } from "vitest";
import {
  MILLIS_PER_DAY,
  MILLIS_PER_HOUR,
  MILLIS_PER_MINUTE,
  MILLIS_PER_WEEK,
  MINUTES_PER_DAY,
  MINUTES_PER_HOUR,
  MINUTES_PER_WEEK,
} from "./index.js";

describe("minutes constants", () => {
  it("holds the exact unit values", () => {
    expect(MINUTES_PER_HOUR).toBe(60);
    expect(MINUTES_PER_DAY).toBe(1440);
    expect(MINUTES_PER_WEEK).toBe(10_080);
  });

  it("agrees with the millis constants", () => {
    expect(MINUTES_PER_HOUR * MILLIS_PER_MINUTE).toBe(MILLIS_PER_HOUR);
    expect(MINUTES_PER_DAY * MILLIS_PER_MINUTE).toBe(MILLIS_PER_DAY);
    expect(MINUTES_PER_WEEK * MILLIS_PER_MINUTE).toBe(MILLIS_PER_WEEK);
  });
});
