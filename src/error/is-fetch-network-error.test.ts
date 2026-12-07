import { describe, expect, it } from "vitest";
import { isFetchNetworkError } from "./index.js";

const createErrorWithoutStack = (message: string) => {
  const error = new TypeError(message);
  error.stack = undefined;
  return error;
};

describe("isFetchNetworkError", () => {
  it("recognises each runtime's wording", () => {
    for (const message of [
      "Failed to fetch",
      "Failed to fetch (api.example.com)",
      "NetworkError when attempting to fetch resource.",
      "fetch failed",
      "Network request failed",
      "error sending request for url (https://x.com/)",
    ]) {
      expect(isFetchNetworkError(new TypeError(message)), message).toBe(true);
    }
  });

  it("matches the shape Node's fetch throws, cause attached", () => {
    const cause = Object.assign(new Error("connect ECONNREFUSED 127.0.0.1:1"), {
      code: "ECONNREFUSED",
    });
    expect(isFetchNetworkError(new TypeError("fetch failed", { cause }))).toBe(true);
  });

  it("accepts Safari's generic message only when it has no stack", () => {
    expect(isFetchNetworkError(createErrorWithoutStack("Load failed"))).toBe(true);
    expect(isFetchNetworkError(new TypeError("Load failed"))).toBe(false);
  });

  it("rejects other errors, aborts and non-errors", () => {
    expect(isFetchNetworkError(new Error("Failed to fetch"))).toBe(false);
    expect(isFetchNetworkError(new TypeError("x is not a function"))).toBe(false);
    expect(isFetchNetworkError(new DOMException("aborted", "AbortError"))).toBe(false);
    expect(isFetchNetworkError({ name: "TypeError", message: "Failed to fetch" })).toBe(
      false,
    );
    expect(isFetchNetworkError(null)).toBe(false);
    expect(isFetchNetworkError("Failed to fetch")).toBe(false);
  });
});

describe("hostile values", () => {
  it("is false for a revoked proxy or a throwing getter instead of throwing", () => {
    const { proxy, revoke } = Proxy.revocable({}, {});
    revoke();
    const hostile = new TypeError("Failed to fetch");
    Object.defineProperty(hostile, "message", {
      get() {
        throw new Error("getter exploded");
      },
    });
    expect(isFetchNetworkError(proxy)).toBe(false);
    expect(isFetchNetworkError(hostile)).toBe(false);
  });
});
