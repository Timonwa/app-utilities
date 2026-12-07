import { afterEach, describe, expect, it, vi } from "vitest";
import { mockRandomBytes } from "./_test-helpers.js";
import {
  generateReadableCode,
  READABLE_CODE_REGEX,
  sanitizeReadableCodeInput,
} from "./index.js";

describe("generators", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("readable codes match their own regex, and the sanitizer reconstructs them", () => {
    mockRandomBytes([9, 24, 5, 28, 30, 16, 20, 10]);
    const code = generateReadableCode();
    expect(code).toBe("K3F7-9TXM");
    expect(code).toMatch(READABLE_CODE_REGEX);
    expect(sanitizeReadableCodeInput(code.toLowerCase().replace("-", ""))).toBe(code);
    // ambiguous characters never appear
    expect(code).not.toMatch(/[ILO01]/);
  });

  it("honours length, group size, and separator", () => {
    expect(generateReadableCode({ length: 9, groupSize: 3, separator: "." })).toMatch(
      /^[A-HJKMNP-Z2-9]{3}\.[A-HJKMNP-Z2-9]{3}\.[A-HJKMNP-Z2-9]{3}$/,
    );
  });

  it("skips grouping when asked", () => {
    expect(generateReadableCode({ length: 8, groupSize: 0 })).toMatch(
      /^[A-HJKMNP-Z2-9]{8}$/,
    );
    expect(generateReadableCode({ length: 4, groupSize: 8 })).toMatch(
      /^[A-HJKMNP-Z2-9]{4}$/,
    );
  });

  it("the sanitizer strips ambiguous characters and caps at 8", () => {
    expect(sanitizeReadableCodeInput("k3f10olw9txmzzz")).toBe("K3FW-9TXM");
    expect(sanitizeReadableCodeInput("k3f")).toBe("K3F");
  });
});

describe("rejection sampling and lengths", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("discards bytes 248-255 so the 31-character alphabet stays uniform", () => {
    mockRandomBytes([248, 250, 255, 0, 30, 31, 61, 1]);
    expect(generateReadableCode({ length: 4, groupSize: 0 })).toBe("A9A9");
  });

  it("floors fractional lengths and group sizes", () => {
    mockRandomBytes();
    expect(generateReadableCode({ length: 5.5, groupSize: 0 })).toHaveLength(5);
    expect(generateReadableCode({ length: 6, groupSize: 2.5 })).toMatch(
      /^\w{2}-\w{2}-\w{2}$/,
    );
  });

  it("returns an empty string for negative and non-finite lengths instead of throwing", () => {
    for (const length of [-1, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(generateReadableCode({ length }), String(length)).toBe("");
    }
  });

  it("skips grouping for a non-finite group size instead of returning nothing", () => {
    mockRandomBytes();
    expect(generateReadableCode({ length: 8, groupSize: Number.NaN })).toMatch(
      /^[A-HJKMNP-Z2-9]{8}$/,
    );
  });

  it("fills more than 65 536 characters in chunks the Web Crypto limit allows", () => {
    const { requestedSizes } = mockRandomBytes();
    expect(generateReadableCode({ length: 70_000, groupSize: 0 })).toHaveLength(70_000);
    expect(Math.max(...requestedSizes)).toBeLessThanOrEqual(65_536);
  });
});

describe("options object", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  // Was positional: generateReadableCode(length, groupSize, separator).
  it("takes length, groupSize and separator as options, each defaulted", () => {
    mockRandomBytes();
    expect(generateReadableCode({ separator: " " })).toBe("ABCD EFGH");
    expect(generateReadableCode({ length: 6 })).toBe("JKMN-PQ");
    expect(generateReadableCode(null as never)).toBe("RSTU-VWXY");
  });
});
