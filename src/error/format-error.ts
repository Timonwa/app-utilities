import {
  readErrorProp,
  readFirebaseErrorMessage,
  readNonEmptyString,
  resolveErrorFallback,
} from "./_shared.js";
import { isHttpError } from "./is-http-error.js";

/** Maps an error code to a user-facing message, or `undefined` when it has none. Which codes
 *  mean what is product knowledge (a Firebase `auth/*` map, an API catalogue), so the app
 *  passes it in. */
export type ErrorMessageResolver = (code: string) => string | undefined;

export interface FormatErrorOptions {
  /** Defaults to "Something went wrong. Try again.", which a blank value also gives. */
  fallback?: string;
  /** Maps a Firebase error's `code` to text, and in `formatAuthError` a string or REST
   *  error code too; a blank or `undefined` result keeps the error's own message. */
  messageForCode?: ErrorMessageResolver;
}

function readDisplayMessage(
  error: unknown,
  options: FormatErrorOptions,
): string | undefined {
  if (isHttpError(error)) {
    const data = readErrorProp(readErrorProp(error, "response"), "data");
    const message =
      readNonEmptyString(readErrorProp(data, "message")) ??
      readNonEmptyString(readErrorProp(error, "message"));
    if (message) return message;
  }

  const firebase = readFirebaseErrorMessage(error, options.messageForCode);
  if (firebase) return firebase.message;

  if (error instanceof Error) return readNonEmptyString(error.message);
  return readNonEmptyString(error);
}

/**
 * One displayable string from an error of any shape: HTTP-like (`response.data.message`),
 * Firebase-shaped, an `Error` or a bare string. `messageForCode` resolves a Firebase error's
 * code (your `auth/*` catalogue, say). An empty or missing message gives `fallback`
 * ("Something went wrong. Try again." when that is empty too), and it never throws.
 *
 * @example formatError({ name: "FirebaseError", code: "auth/wrong-password", message: "Firebase: Error" }, { messageForCode: (code) => (code === "auth/wrong-password" ? "Incorrect password" : undefined) }) // "Incorrect password"
 */
export function formatError(error: unknown, options: FormatErrorOptions = {}): string {
  const resolvedOptions = options ?? {};
  try {
    return (
      readDisplayMessage(error, resolvedOptions) ??
      resolveErrorFallback(resolvedOptions.fallback)
    );
  } catch {
    // A throwing getter, proxy trap or `messageForCode` must not turn error display into a second error.
    return resolveErrorFallback(resolvedOptions.fallback);
  }
}
