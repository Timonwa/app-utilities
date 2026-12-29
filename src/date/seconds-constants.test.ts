import { describe, expect, it } from "vitest";
import {
  MILLIS_PER_DAY,
  MILLIS_PER_HOUR,
  MILLIS_PER_MINUTE,
  MILLIS_PER_SECOND,
  MILLIS_PER_WEEK,
  SECONDS_PER_DAY,
  SECONDS_PER_HOUR,
  SECONDS_PER_MINUTE,
  SECONDS_PER_WEEK,
} from "./index.js";

describe("seconds constants", () => {
  it("holds the exact unit values", () => {
    expect(SECONDS_PER_MINUTE).toBe(60);
    expect(SECONDS_PER_HOUR).toBe(3600);
    expect(SECONDS_PER_DAY).toBe(86_400);
    expect(SECONDS_PER_WEEK).toBe(604_800);
  });

  it("agrees with the millis constants", () => {
    expect(SECONDS_PER_MINUTE * MILLIS_PER_SECOND).toBe(MILLIS_PER_MINUTE);
    expect(SECONDS_PER_HOUR * MILLIS_PER_SECOND).toBe(MILLIS_PER_HOUR);
    expect(SECONDS_PER_DAY * MILLIS_PER_SECOND).toBe(MILLIS_PER_DAY);
    expect(SECONDS_PER_WEEK * MILLIS_PER_SECOND).toBe(MILLIS_PER_WEEK);
  });
});
