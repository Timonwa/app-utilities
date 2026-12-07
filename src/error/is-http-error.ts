import { readErrorProp, readHttpStatus } from "./_shared.js";

/**
 * The structural shape of an HTTP error from any client — axios, ky, a fetch wrapper, a
 * typed server error. Duck-typed on purpose: depending on one client library would make
 * every consumer install it.
 */
export interface HttpErrorLike {
  /** The client's own text, such as axios's "Request failed with status code 404". */
  message?: string;
  /** An HTTP status set on the error itself; `response.status` wins when both are set. */
  status?: number;
  /** The client's error code, such as axios's `"ERR_BAD_REQUEST"`. */
  code?: string;
  /** The server's reply; absent when none arrived. */
  response?: {
    /** The HTTP status, preferred over the error's own `status`. */
    status?: number;
    /** A fetch `Headers` or plain object; `Retry-After` is read in any casing. */
    headers?: unknown;
    /** The parsed body, read for `message`, `error` and `errors`. */
    data?: unknown;
  };
  /** Set by axios; `true` marks an HTTP error even without a status. */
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
