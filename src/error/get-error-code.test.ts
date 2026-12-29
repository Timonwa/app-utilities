import { describe, expect, it } from "vitest";
import { firebaseError } from "./_test-helpers.js";
import { getErrorCode } from "./index.js";

describe("getErrorCode", () => {
  it("reads a string code from a plain object or an Error", () => {
    expect(getErrorCode(firebaseError)).toBe("auth/wrong-password");
    expect(getErrorCode(Object.assign(new Error("missing"), { code: "ENOENT" }))).toBe(
      "ENOENT",
    );
  });

  it("reads a whole-number code, including zero", () => {
    expect(getErrorCode({ code: 6 })).toBe(6);
    expect(getErrorCode({ code: 0 })).toBe(0);
  });

  it("ignores blank strings, NaN, fractions, infinities and other types", () => {
    for (const code of ["", "  ", Number.NaN, 1.5, Infinity, null, true, {}, ["E"]]) {
      expect(getErrorCode({ code }), String(code)).toBeUndefined();
    }
  });

  it("returns undefined for an error without a code", () => {
    expect(getErrorCode(new Error("plain"))).toBeUndefined();
    expect(getErrorCode({ status: 404 })).toBeUndefined();
    expect(getErrorCode("ENOENT")).toBeUndefined();
    expect(getErrorCode(null)).toBeUndefined();
    expect(getErrorCode(undefined)).toBeUndefined();
  });

  it("reads only the error's own code, not its cause's", () => {
    const cause = { code: "ECONNREFUSED" };
    const error = new TypeError("fetch failed", { cause });
    expect(getErrorCode(error)).toBeUndefined();
    expect(getErrorCode(error.cause)).toBe("ECONNREFUSED");
  });

  it("never throws on a throwing getter or a revoked proxy", () => {
    const hostile = {
      get code(): unknown {
        throw new Error("getter exploded");
      },
    };
    const { proxy, revoke } = Proxy.revocable({}, {});
    revoke();
    expect(getErrorCode(hostile)).toBeUndefined();
    expect(getErrorCode(proxy)).toBeUndefined();
  });
});
