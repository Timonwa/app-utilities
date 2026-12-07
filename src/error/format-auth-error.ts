import {
  readErrorProp,
  readFirebaseErrorMessage,
  readNonEmptyString,
  resolveErrorFallback,
  resolveMessageForCode,
} from "./_shared.js";
import type { FormatErrorOptions } from "./format-error.js";

// A code alone (`"invalid_grant"`), or Identity Toolkit's "WEAK_PASSWORD : detail" form.
function resolveCodeText(
  text: string | undefined,
  options: FormatErrorOptions,
): string | undefined {
  if (!text) return undefined;
  const separatorIndex = text.indexOf(" : ");
  const codePrefix = separatorIndex === -1 ? undefined : text.slice(0, separatorIndex);
  return (
    resolveMessageForCode(text, options.messageForCode) ??
    resolveMessageForCode(codePrefix, options.messageForCode) ??
    text
  );
}

function readAuthMessage(
  error: unknown,
  options: FormatErrorOptions,
): string | undefined {
  const inner = readErrorProp(
    readErrorProp(readErrorProp(error, "response"), "data"),
    "error",
  );
  const unwrapped = inner ?? error;

  const firebase = readFirebaseErrorMessage(unwrapped, options.messageForCode);
  if (firebase) return firebase.message;

  if (unwrapped instanceof Error) return readNonEmptyString(unwrapped.message);
  if (typeof unwrapped === "string") {
    return resolveCodeText(readNonEmptyString(unwrapped), options);
  }
  // Identity Toolkit REST sends `{ code: 400, message: "INVALID_PASSWORD" }`.
  if (inner !== undefined) {
    return resolveCodeText(readNonEmptyString(readErrorProp(inner, "message")), options);
  }
  return undefined;
}

/**
 * Like `formatError`, but unwraps `response.data.error` first: auth providers wrap the real
 * error there, and the envelope's "Request failed with status 400" is never the one to show.
 * A string error (`"invalid_grant"`) or a REST error's `message` (`"INVALID_PASSWORD"`) goes
 * through `messageForCode`; empty messages give `fallback` ("Something went wrong. Try
 * again."), and it never throws.
 *
 * @example formatAuthError({ response: { status: 400, data: { error: "invalid_grant" } } }, { messageForCode: (code) => (code === "invalid_grant" ? "Your session expired" : undefined) }) // "Your session expired"
 */
export function formatAuthError(
  error: unknown,
  options: FormatErrorOptions = {},
): string {
  const resolvedOptions = options ?? {};
  try {
    return (
      readAuthMessage(error, resolvedOptions) ??
      resolveErrorFallback(resolvedOptions.fallback)
    );
  } catch {
    // A throwing getter, proxy trap or `messageForCode` must not turn error display into a second error.
    return resolveErrorFallback(resolvedOptions.fallback);
  }
}
