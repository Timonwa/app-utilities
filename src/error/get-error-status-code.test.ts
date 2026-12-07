import { describe, expect, it } from "vitest";
import { getErrorStatusCode, hasErrorStatusCode } from "./index.js";

describe("shape guards", () => {
  it("status helpers agree", () => {
    const err = { response: { status: 404 } };
    expect(getErrorStatusCode(err)).toBe(404);
    expect(hasErrorStatusCode(err, 404)).toBe(true);
    expect(hasErrorStatusCode(err, 500)).toBe(false);
    expect(getErrorStatusCode("nope")).toBeUndefined();
  });
});

describe("precedence and degradation", () => {
  it("prefers response.status over a top-level status", () => {
    expect(getErrorStatusCode({ status: 400, response: { status: 404 } })).toBe(404);
  });

  it("falls back to the top-level status", () => {
    expect(getErrorStatusCode({ status: 400 })).toBe(400);
  });

  it("returns undefined for non-HTTP shapes", () => {
    expect(getErrorStatusCode(new Error("plain"))).toBeUndefined();
    expect(getErrorStatusCode(null)).toBeUndefined();
  });
});

describe("only numeric statuses", () => {
  // A string status came back typed as a number, so `=== 404` silently failed.
  it("ignores string, NaN, fractional and out-of-range statuses", () => {
    for (const status of ["404", Number.NaN, 404.5, 0, 99, 600, Infinity]) {
      expect(getErrorStatusCode({ isAxiosError: true, status }), String(status)).toBe(
        undefined,
      );
    }
  });

  it("falls back to a numeric top-level status when response.status is not one", () => {
    expect(getErrorStatusCode({ status: 503, response: { status: "503" } })).toBe(503);
  });

  it("is false for hasErrorStatusCode with no status to compare", () => {
    expect(hasErrorStatusCode({}, Number.NaN)).toBe(false);
    expect(hasErrorStatusCode({ status: "404" }, 404)).toBe(false);
  });
});

describe("hostile values", () => {
  it("never throws on a throwing getter or a revoked proxy", () => {
    const hostile = {
      get response(): unknown {
        throw new Error("getter exploded");
      },
    };
    const { proxy, revoke } = Proxy.revocable({}, {});
    revoke();
    expect(getErrorStatusCode(hostile)).toBeUndefined();
    expect(getErrorStatusCode(proxy)).toBeUndefined();
    expect(hasErrorStatusCode(proxy, 404)).toBe(false);
  });
});
