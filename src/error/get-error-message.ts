import { readErrorProp, readNonEmptyString, resolveErrorFallback } from "./_shared.js";
import { isHttpError } from "./is-http-error.js";

export interface GetErrorMessageOptions {
  /** Defaults to "Something went wrong. Try again.", which a blank value also gives. */
  fallback?: string;
  /** Joins the messages of a `response.data.errors` array; defaults to `"; "`. */
  separator?: string;
}

// A comma is common inside API messages ("Enter a date, like 27 3 2007"); a semicolon rarely is.
const DEFAULT_SEPARATOR = "; ";

// `errors` arrays hold strings or `{ field, message }` objects; anything else is skipped.
function joinErrorList(errors: unknown, separator: string): string | undefined {
  if (!Array.isArray(errors)) return undefined;
  const messages = errors
    .map(
      (entry) =>
        readNonEmptyString(entry) ?? readNonEmptyString(readErrorProp(entry, "message")),
    )
    .filter((message) => message !== undefined);
  return messages.length > 0 ? messages.join(separator) : undefined;
}

function readErrorMessage(error: unknown, separator: string): string | undefined {
  if (isHttpError(error)) {
    const data = error.response?.data;
    return (
      readNonEmptyString(readErrorProp(data, "message")) ??
      readNonEmptyString(readErrorProp(data, "error")) ??
      readNonEmptyString(readErrorProp(data, "errors")) ??
      joinErrorList(readErrorProp(data, "errors"), separator) ??
      readNonEmptyString(error.message)
    );
  }
  return readNonEmptyString(error) ?? readNonEmptyString(readErrorProp(error, "message"));
}

/**
 * A displayable message from an unknown error, drilling into
 * `response.data.{message,error,errors}` when present. Only non-empty string messages count,
 * and an `errors` array of strings or `{ message }` objects is joined with `separator` ("; ",
 * since commas occur inside messages). Anything else gives `fallback` ("Something went wrong.
 * Try again." when empty); it never throws.
 *
 * @example getErrorMessage({ status: 404, response: { data: { message: "Event not found" } } }) // "Event not found"
 */
export function getErrorMessage(
  error: unknown,
  options: GetErrorMessageOptions = {},
): string {
  const fallback = resolveErrorFallback(options?.fallback);
  const separator =
    typeof options?.separator === "string" ? options.separator : DEFAULT_SEPARATOR;
  try {
    return readErrorMessage(error, separator) ?? fallback;
  } catch {
    // A throwing getter or proxy trap must not turn error display into a second error.
    return fallback;
  }
}
