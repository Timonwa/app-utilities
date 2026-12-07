import { readErrorProp, readHttpStatus } from "./_shared.js";

/**
 * The structural shape of an HTTP error from any client — axios, ky, a fetch wrapper, a
 * typed server error. Duck-typed on purpose: depending on one client library would make
 * every consumer install it.
 */
export interface HttpErrorLike {
  message?: string;
  status?: number;
  code?: string;
  response?: {
    status?: number;
    headers?: unknown;
    data?: unknown;
  };
  isAxiosError?: boolean;
}

/**
 * Narrows an unknown value to an HTTP-shaped error: an `isAxiosError` flag, or an HTTP status
 * (a whole number from 100 to 599) in `status` or `response.status`. Never throws, even on a
 * throwing getter or a revoked proxy.
 *
 * @example isHttpError({ response: { status: 404 } }) // true
 */
export function isHttpError(error: unknown): error is HttpErrorLike {
  try {
    return (
      readErrorProp(error, "isAxiosError") === true ||
      readHttpStatus(readErrorProp(error, "status")) !== undefined ||
      readHttpStatus(readErrorProp(readErrorProp(error, "response"), "status")) !==
        undefined
    );
  } catch {
    return false;
  }
}
