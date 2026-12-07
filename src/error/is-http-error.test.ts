import { describe, expect, it } from "vitest";
import { isHttpError } from "./index.js";

describe("shape guards", () => {
  it("recognises HTTP-shaped errors from any client", () => {
    expect(isHttpError({ isAxiosError: true })).toBe(true);
    expect(isHttpError({ status: 404 })).toBe(true);
    expect(isHttpError({ response: { status: 500 } })).toBe(true);
    expect(isHttpError(new Error("plain"))).toBe(false);
    expect(isHttpError(null)).toBe(false);
  });
});

describe("numeric statuses and hostile values", () => {
  it("is false when the only status is not an HTTP status number", () => {
    expect(isHttpError({ status: "404" })).toBe(false);
    expect(isHttpError({ status: Number.NaN })).toBe(false);
    expect(isHttpError({ response: { status: 0 } })).toBe(false);
  });

  it("never throws on a throwing getter or a revoked proxy", () => {
    const hostile = {
      get isAxiosError(): unknown {
        throw new Error("getter exploded");
      },
    };
    const { proxy, revoke } = Proxy.revocable({}, {});
    revoke();
    expect(isHttpError(hostile)).toBe(false);
    expect(isHttpError(proxy)).toBe(false);
  });
});
