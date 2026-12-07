import { describe, expect, it } from "vitest";
import { getUsageLevel } from "./index.js";

describe("getUsageLevel", () => {
  it("bands a percentage without naming a colour", () => {
    expect(getUsageLevel(10)).toBe("low");
    expect(getUsageLevel(60)).toBe("medium");
    expect(getUsageLevel(75)).toBe("high");
    expect(getUsageLevel(95)).toBe("critical");
  });

  it("takes its own thresholds, since 'high' differs per quota", () => {
    expect(getUsageLevel(30, { medium: 10, high: 20, critical: 25 })).toBe("critical");
  });

  it("treats each threshold as inclusive", () => {
    expect(getUsageLevel(50)).toBe("medium");
    expect(getUsageLevel(70)).toBe("high");
    expect(getUsageLevel(90)).toBe("critical");
    expect(getUsageLevel(49.9)).toBe("low");
  });
});

describe("getUsageLevel guards", () => {
  it("reads null or undefined thresholds as the defaults", () => {
    expect(getUsageLevel(50, null)).toBe("medium");
    expect(getUsageLevel(95, undefined)).toBe("critical");
  });

  it("reads NaN and missing usage as no usage, and Infinity as critical", () => {
    expect(getUsageLevel(Number.NaN)).toBe("low");
    expect(getUsageLevel(null)).toBe("low");
    expect(getUsageLevel(undefined)).toBe("low");
    expect(getUsageLevel(Number.POSITIVE_INFINITY)).toBe("critical");
    expect(getUsageLevel(Number.NEGATIVE_INFINITY)).toBe("low");
  });

  it("handles negative and over-100 percentages", () => {
    expect(getUsageLevel(-5)).toBe("low");
    expect(getUsageLevel(150)).toBe("critical");
  });
});

describe("getUsageLevel partial thresholds", () => {
  it("fills each missing threshold from the defaults", () => {
    expect(getUsageLevel(80, { critical: 80 })).toBe("critical");
    expect(getUsageLevel(75, { critical: 80 })).toBe("high");
    expect(getUsageLevel(55, { high: 55 })).toBe("high");
    expect(getUsageLevel(40, { medium: 40 })).toBe("medium");
    expect(getUsageLevel(60, {})).toBe("medium");
  });
});
