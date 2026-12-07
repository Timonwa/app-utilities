import { readErrorProp, readHttpStatus } from "./_shared.js";

/**
 * Reads the HTTP status from an error, preferring `response.status` over `status`; `undefined`
 * for anything else. Only a whole number from 100 to 599 counts, so `"404"` and `NaN` don't,
 * and a throwing getter or revoked proxy gives `undefined` rather than an exception.
 *
 * @example getErrorStatusCode({ status: 400, response: { status: 404 } }) // 404
 */
export function getErrorStatusCode(error: unknown): number | undefined {
  try {
    return (
      readHttpStatus(readErrorProp(readErrorProp(error, "response"), "status")) ??
      readHttpStatus(readErrorProp(error, "status"))
    );
  } catch {
    return undefined;
  }
}
