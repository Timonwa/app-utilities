import { afterEach, describe, expect, it, vi } from "vitest";
import { mockRandomBytes } from "./_test-helpers.js";
import { generateNumericCode } from "./index.js";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("generateNumericCode", () => {
  it("produces only digits at the requested length", () => {
    for (let run = 0; run < 20; run++) {
      expect(generateNumericCode(6)).toMatch(/^\d{6}$/);
    }
    expect(generateNumericCode(4)).toMatch(/^\d{4}$/);
    expect(generateNumericCode(1)).toMatch(/^\d$/);
  });

  it("returns an empty string for length zero", () => {
    expect(generateNumericCode(0)).toBe("");
  });

  it("draws fresh bytes on each call", () => {
    mockRandomBytes([1, 2, 3, 4]);
    expect(generateNumericCode(2)).toBe("12");
    expect(generateNumericCode(2)).toBe("34");
  });
});

describe("rejection sampling and lengths", () => {
  it("discards bytes 250-255 so no digit is favoured", () => {
    mockRandomBytes([250, 251, 252, 253, 254, 255, 7, 13, 249, 0]);
    expect(generateNumericCode(4)).toBe("7390");
  });

  it("maps each accepted byte to its last digit", () => {
    mockRandomBytes([0, 9, 10, 99, 100, 249]);
    expect(generateNumericCode(6)).toBe("090909");
  });

  it("floors a fractional length instead of overshooting it", () => {
    mockRandomBytes();
    expect(generateNumericCode(2.5)).toHaveLength(2);
  });

  it("returns an empty string for negative and non-finite lengths instead of throwing", () => {
    for (const length of [-1, -0.5, Number.NaN, Number.POSITIVE_INFINITY, null]) {
      expect(generateNumericCode(length as number), String(length)).toBe("");
    }
  });

  it("fills more than 65 536 digits in chunks the Web Crypto limit allows", () => {
    const { requestedSizes } = mockRandomBytes();
    const code = generateNumericCode(70_000);
    expect(code).toHaveLength(70_000);
    expect(code).toMatch(/^\d+$/);
    expect(Math.max(...requestedSizes)).toBeLessThanOrEqual(65_536);
  });
});
