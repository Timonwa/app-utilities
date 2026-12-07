import { readErrorProp } from "./_shared.js";
import { getErrorStatusCode } from "./get-error-status-code.js";
import { isHttpError } from "./is-http-error.js";

// RFC 9110 delay-seconds is digits only; a fraction is tolerated and rounded up.
const DELAY_SECONDS_PATTERN = /^\d+(?:\.\d+)?$/;

function readRetryAfterHeader(headers: unknown): unknown {
  if (typeof headers !== "object" || headers === null) return undefined;
  const get = readErrorProp(headers, "get");
  if (typeof get === "function") {
    const value: unknown = get.call(headers, "retry-after");
    return value;
  }
  const key = Object.keys(headers).find((name) => name.toLowerCase() === "retry-after");
  return key === undefined ? undefined : readErrorProp(headers, key);
}

function parseRetryAfterHeader(value: unknown): number | undefined {
  if (typeof value === "number") {
    return Number.isFinite(value) && value >= 0 ? Math.ceil(value) : undefined;
  }
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  if (DELAY_SECONDS_PATTERN.test(text)) return Math.ceil(Number(text));

  const dateMillis = Date.parse(text);
  // The round trip accepts only a real IMF-fixdate ("Sun, 06 Nov 1994 08:49:37 GMT").
  if (Number.isNaN(dateMillis) || new Date(dateMillis).toUTCString() !== text) {
    return undefined;
  }
  return Math.max(0, Math.ceil((dateMillis - Date.now()) / 1000));
}

function readRetryAfterSeconds(error: unknown): number | undefined {
  if (!isHttpError(error) || getErrorStatusCode(error) !== 429) return undefined;

  const fromHeader = parseRetryAfterHeader(readRetryAfterHeader(error.response?.headers));
  if (fromHeader !== undefined) return fromHeader;

  const details = readErrorProp(readErrorProp(error.response?.data, "error"), "details");
  const retryAfter = readErrorProp(details, "retryAfter");
  if (typeof retryAfter === "number" && Number.isFinite(retryAfter) && retryAfter >= 0) {
    return Math.ceil(retryAfter);
  }
  return undefined;
}

/**
 * The Retry-After delay of a 429 response in whole seconds, from the header (seconds or an
 * HTTP date; a fetch `Headers` or a plain object in any casing), then a structured
 * `response.data.error.details.retryAfter`. Never negative; `undefined` for anything else,
 * so callers gate on it directly.
 *
 * @example getErrorRetryAfterSeconds({ response: { status: 429, headers: { "retry-after": "30" } } }) // 30
 */
export function getErrorRetryAfterSeconds(error: unknown): number | undefined {
  try {
    return readRetryAfterSeconds(error);
  } catch {
    // A throwing `headers.get` or getter means no usable hint, not a crash.
    return undefined;
  }
}
