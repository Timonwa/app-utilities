import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getErrorRetryAfterSeconds } from "./index.js";

describe("retry-after", () => {
  it("reads the header on a 429, whole seconds", () => {
    expect(
      getErrorRetryAfterSeconds({
        response: { status: 429, headers: { "retry-after": "29.2" } },
      }),
    ).toBe(30);
  });

  it("falls back to the structured field, and gates on 429", () => {
    expect(
      getErrorRetryAfterSeconds({
        response: { status: 429, data: { error: { details: { retryAfter: 15 } } } },
      }),
    ).toBe(15);
    expect(getErrorRetryAfterSeconds({ response: { status: 500 } })).toBeUndefined();
  });
});

describe("degradation", () => {
  it("returns undefined on a 429 with neither header nor structured field", () => {
    expect(getErrorRetryAfterSeconds({ response: { status: 429 } })).toBeUndefined();
  });

  it("ignores a non-numeric header", () => {
    expect(
      getErrorRetryAfterSeconds({
        response: { status: 429, headers: { "retry-after": "soon" } },
      }),
    ).toBeUndefined();
  });

  it("reads a zero header as retry now", () => {
    expect(
      getErrorRetryAfterSeconds({
        response: { status: 429, headers: { "retry-after": "0" } },
      }),
    ).toBe(0);
  });

  it("returns undefined for non-HTTP errors", () => {
    expect(getErrorRetryAfterSeconds(new Error("boom"))).toBeUndefined();
    expect(getErrorRetryAfterSeconds(undefined)).toBeUndefined();
  });
});

const rateLimited = (headers: unknown, data?: unknown) => ({
  response: { status: 429, headers, data },
});

describe("header sources", () => {
  it("reads a fetch or ky Headers instance", () => {
    expect(
      getErrorRetryAfterSeconds(rateLimited(new Headers({ "Retry-After": "12" }))),
    ).toBe(12);
  });

  it("calls any headers.get, as axios's AxiosHeaders has", () => {
    const headers = { get: (name: string) => (name === "retry-after" ? "7" : null) };
    expect(getErrorRetryAfterSeconds(rateLimited(headers))).toBe(7);
  });

  it("finds the key in any casing on a plain object", () => {
    expect(getErrorRetryAfterSeconds(rateLimited({ "Retry-After": "5" }))).toBe(5);
    expect(getErrorRetryAfterSeconds(rateLimited({ "RETRY-AFTER": "6" }))).toBe(6);
  });

  it("returns undefined when headers.get throws", () => {
    const headers = {
      get: () => {
        throw new Error("boom");
      },
    };
    expect(getErrorRetryAfterSeconds(rateLimited(headers))).toBeUndefined();
  });
});

describe("header values", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-03-01T12:00:00.000Z"));
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("turns an HTTP date into the seconds until then", () => {
    const headers = { "retry-after": "Sun, 01 Mar 2026 12:01:30 GMT" };
    expect(getErrorRetryAfterSeconds(rateLimited(headers))).toBe(90);
  });

  it("reads an HTTP date in the past as zero", () => {
    const headers = { "retry-after": "Sun, 01 Mar 2026 11:00:00 GMT" };
    expect(getErrorRetryAfterSeconds(rateLimited(headers))).toBe(0);
  });

  it("rejects hex, exponent, signed and other non-decimal forms", () => {
    for (const value of [
      "0x10",
      "0b11",
      "1e3",
      "-5",
      "+5",
      "Infinity",
      "",
      "2026-03-01",
    ]) {
      expect(
        getErrorRetryAfterSeconds(rateLimited({ "retry-after": value })),
        value,
      ).toBeUndefined();
    }
  });

  it("falls back to the body when the header is unusable", () => {
    expect(
      getErrorRetryAfterSeconds(
        rateLimited(
          { "retry-after": "0x10" },
          { error: { details: { retryAfter: 15 } } },
        ),
      ),
    ).toBe(15);
  });

  it("stays linear on a 200 000-character header", () => {
    expect(
      getErrorRetryAfterSeconds(
        rateLimited({ "retry-after": `${"1".repeat(200_000)}x` }),
      ),
    ).toBeUndefined();
  });
});

describe("structured fallback", () => {
  it("returns only finite, non-negative numbers", () => {
    for (const retryAfter of [Number.NaN, Number.POSITIVE_INFINITY, -5, "15"]) {
      expect(
        getErrorRetryAfterSeconds(
          rateLimited(undefined, { error: { details: { retryAfter } } }),
        ),
        String(retryAfter),
      ).toBeUndefined();
    }
    expect(
      getErrorRetryAfterSeconds(
        rateLimited(undefined, { error: { details: { retryAfter: 0 } } }),
      ),
    ).toBe(0);
  });
});
