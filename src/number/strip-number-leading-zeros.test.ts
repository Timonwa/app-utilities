import { describe, expect, it } from "vitest";
import { stripNumberLeadingZeros } from "./index.js";

describe("stripNumberLeadingZeros", () => {
  it("strips leading zeros from a digit string", () => {
    expect(stripNumberLeadingZeros("0045")).toBe("45");
    expect(stripNumberLeadingZeros("007")).toBe("7");
    expect(stripNumberLeadingZeros("0")).toBe("0");
    expect(stripNumberLeadingZeros("100")).toBe("100");
  });

  it("collapses an all-zero string to a single zero", () => {
    expect(stripNumberLeadingZeros("000")).toBe("0");
  });

  it("only touches purely numeric strings", () => {
    expect(stripNumberLeadingZeros("012.5")).toBe("012.5");
    expect(stripNumberLeadingZeros("-007")).toBe("-007");
    expect(stripNumberLeadingZeros("")).toBe("");
  });

  it("reads null and undefined as empty", () => {
    expect(stripNumberLeadingZeros(null)).toBe("");
    expect(stripNumberLeadingZeros(undefined)).toBe("");
  });

  it("stays linear on a 200 000-zero input", () => {
    expect(stripNumberLeadingZeros(`${"0".repeat(200_000)}1`)).toBe("1");
    expect(stripNumberLeadingZeros("0".repeat(200_000))).toBe("0");
  });
});

describe("stripNumberLeadingZeros non-strings", () => {
  // `.slice` on a number threw a TypeError.
  it("reads a number from an untyped caller as its digits", () => {
    expect(stripNumberLeadingZeros(45 as unknown as string)).toBe("45");
  });
});
