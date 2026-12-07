import type { ErrorMessageResolver } from "./format-error.js";

/** A property of an object; `undefined` for a primitive. A hostile getter still throws, so
 *  every caller sits behind a try/catch. */
export function readErrorProp(value: unknown, key: string): unknown {
  if (typeof value !== "object" || value === null) return undefined;
  const property: unknown = Reflect.get(value, key);
  return property;
}

/** A string with something to show; empty and whitespace-only strings count as absent. */
export const readNonEmptyString = (value: unknown): string | undefined =>
  typeof value === "string" && value.trim() !== "" ? value : undefined;

/** An HTTP status: a whole number from 100 to 599, so `"404"`, `NaN` and `0` are not one. */
export const readHttpStatus = (value: unknown): number | undefined =>
  typeof value === "number" && Number.isInteger(value) && value >= 100 && value <= 599
    ? value
    : undefined;

// Says what happened and the one next step every error allows, for any error with no message.
export const DEFAULT_ERROR_FALLBACK = "Something went wrong. Try again.";

/** The caller's fallback when it has text, otherwise the package default. */
export const resolveErrorFallback = (fallback: unknown): string =>
  readNonEmptyString(fallback) ?? DEFAULT_ERROR_FALLBACK;

/** Resolves `code` through the caller's map; an empty or non-string result counts as no match. */
export function resolveMessageForCode(
  code: string | undefined,
  messageForCode: ErrorMessageResolver | undefined,
): string | undefined {
  if (!code || typeof messageForCode !== "function") return undefined;
  return readNonEmptyString(messageForCode(code));
}

/**
 * The display text of a Firebase-shaped error (`name === "FirebaseError"`, duck-typed so
 * Firebase isn't a dependency): its `code` through `messageForCode`, else its `message`.
 * `undefined` when the value isn't one; `{ message: undefined }` when it is but has no text.
 */
export function readFirebaseErrorMessage(
  value: unknown,
  messageForCode: ErrorMessageResolver | undefined,
): { message: string | undefined } | undefined {
  if (readErrorProp(value, "name") !== "FirebaseError") return undefined;
  const code = readNonEmptyString(readErrorProp(value, "code"));
  return {
    message:
      resolveMessageForCode(code, messageForCode) ??
      readNonEmptyString(readErrorProp(value, "message")),
  };
}
