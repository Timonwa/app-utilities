import { describe, expect, it } from "vitest";
import { firebaseError } from "./_test-helpers.js";
import { hasErrorCode } from "./index.js";

describe("hasErrorCode", () => {
  it("matches an error carrying that code", () => {
    expect(hasErrorCode(firebaseError, "auth/wrong-password")).toBe(true);
    expect(hasErrorCode({ code: 6 }, 6)).toBe(true);
  });

  it("returns false for a different code", () => {
    expect(hasErrorCode(firebaseError, "auth/user-not-found")).toBe(false);
    expect(hasErrorCode({ code: "ENOENT" }, "enoent")).toBe(false);
  });

  it("doesn't match a number with its string form", () => {
    expect(hasErrorCode({ code: 6 }, "6")).toBe(false);
    expect(hasErrorCode({ code: "6" }, 6)).toBe(false);
  });

  it("returns false when the error has no usable code", () => {
    expect(hasErrorCode(new Error("plain"), "ENOENT")).toBe(false);
    expect(hasErrorCode(null, "ENOENT")).toBe(false);
    expect(hasErrorCode({ code: "" }, "")).toBe(false);
    expect(hasErrorCode({ code: Number.NaN }, Number.NaN)).toBe(false);
  });

  it("never throws on a revoked proxy", () => {
    const { proxy, revoke } = Proxy.revocable({}, {});
    revoke();
    expect(hasErrorCode(proxy, "ENOENT")).toBe(false);
  });
});
