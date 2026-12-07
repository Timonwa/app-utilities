import { afterEach, describe, expect, it, vi } from "vitest";
import { generateUuid } from "./index.js";

describe("generators", () => {
  it("uuid v4 shape, no library", () => {
    expect(generateUuid()).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
    );
  });
});

describe("runtime support", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("returns the runtime's crypto.randomUUID value", () => {
    vi.spyOn(crypto, "randomUUID").mockReturnValue(
      "550e8400-e29b-41d4-a716-446655440000",
    );
    expect(generateUuid()).toBe("550e8400-e29b-41d4-a716-446655440000");
  });

  it("throws a clear Error naming the requirements when crypto.randomUUID is missing", () => {
    vi.stubGlobal("crypto", {});
    expect(() => generateUuid()).toThrow(/crypto\.randomUUID: use Node 19\+/);
    vi.stubGlobal("crypto", undefined);
    expect(() => generateUuid()).toThrow(/polyfill/);
  });
});
