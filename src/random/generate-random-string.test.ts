import { afterEach, describe, expect, it, vi } from "vitest";
import { generateNumericCode, generateRandomString } from "./index.js";

describe("generators", () => {
  it("random string and numeric code respect length and alphabet", () => {
    expect(generateRandomString(12)).toMatch(/^[A-Za-z0-9]{12}$/);
    expect(generateNumericCode(6)).toMatch(/^\d{6}$/);
  });

  it("defaults to 8 characters", () => {
    expect(generateRandomString()).toMatch(/^[A-Za-z0-9]{8}$/);
  });
});

describe("mocked randomness", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("maps Math.random onto the alphabet, first to last character", () => {
    vi.spyOn(Math, "random")
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(0.999_999)
      .mockReturnValueOnce(26 / 62);
    expect(generateRandomString(3)).toBe("A9a");
  });
});

describe("lengths", () => {
  it("floors fractions and gives an empty string for negative or non-finite lengths", () => {
    expect(generateRandomString(3.7)).toHaveLength(3);
    for (const length of [-1, 0, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(generateRandomString(length), String(length)).toBe("");
    }
  });
});
