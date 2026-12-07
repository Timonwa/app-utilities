import { afterEach, describe, expect, it, vi } from "vitest";
import { generateTransactionReference } from "./index.js";

describe("generators", () => {
  it("transaction ref combines the uid tail with a random suffix", () => {
    expect(generateTransactionReference("user12345678")).toMatch(
      /^12345678-[A-Za-z0-9]{8}$/,
    );
  });

  it("keeps a short uid whole", () => {
    expect(generateTransactionReference("abc")).toMatch(/^abc-[A-Za-z0-9]{8}$/);
  });
});

describe("null ids and mocked randomness", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("differs between calls for the same uid", () => {
    let call = 0;
    vi.spyOn(Math, "random").mockImplementation(() => (call++ < 8 ? 0 : 0.5));
    expect(generateTransactionReference("user12345678")).toBe("12345678-AAAAAAAA");
    expect(generateTransactionReference("user12345678")).toBe("12345678-ffffffff");
  });

  it("builds the suffix from Math.random", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    expect(generateTransactionReference("user12345678")).toBe("12345678-AAAAAAAA");
  });

  it("reads a null or undefined id as empty instead of throwing", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    expect(generateTransactionReference(null)).toBe("-AAAAAAAA");
    expect(generateTransactionReference(undefined)).toBe("-AAAAAAAA");
  });
});
