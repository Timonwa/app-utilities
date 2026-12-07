import { readErrorProp } from "./_shared.js";
import { isHttpError } from "./is-http-error.js";

const GENERIC_ERROR_MESSAGE = "An unexpected error occurred";

const readNonEmptyString = (value: unknown): string | undefined =>
  typeof value === "string" && value !== "" ? value : undefined;

// `errors` arrays hold strings or `{ field, message }` objects; anything else is skipped.
function joinErrorList(errors: unknown): string | undefined {
  if (!Array.isArray(errors)) return undefined;
  const messages = errors
    .map(
      (entry) =>
        readNonEmptyString(entry) ?? readNonEmptyString(readErrorProp(entry, "message")),
    )
    .filter((message) => message !== undefined);
  return messages.length > 0 ? messages.join(", ") : undefined;
}

function readErrorMessage(error: unknown): string | undefined {
  if (isHttpError(error)) {
    const data = error.response?.data;
    return (
      readNonEmptyString(readErrorProp(data, "message")) ??
      readNonEmptyString(readErrorProp(data, "error")) ??
      readNonEmptyString(readErrorProp(data, "errors")) ??
      joinErrorList(readErrorProp(data, "errors")) ??
      readNonEmptyString(error.message)
    );
  }
  return readNonEmptyString(error) ?? readNonEmptyString(readErrorProp(error, "message"));
}

/**
 * A displayable message from an unknown error, drilling into
 * `response.data.{message,error,errors}` when present. Only non-empty string messages
 * count, `errors` arrays of strings or `{ message }` objects are joined, and anything else
 * gives a generic message; it never throws.
 *
 * @example getErrorMessage({ status: 404, response: { data: { message: "Event not found" } } }) // "Event not found"
 */
export function getErrorMessage(error: unknown): string {
  try {
    return readErrorMessage(error) ?? GENERIC_ERROR_MESSAGE;
  } catch {
    // A throwing getter or proxy trap must not turn error display into a second error.
    return GENERIC_ERROR_MESSAGE;
  }
}
