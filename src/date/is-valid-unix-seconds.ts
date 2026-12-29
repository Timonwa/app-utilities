// The largest distance from the epoch a Date can hold, in either direction, in seconds.
const MAX_DATE_SECONDS = 8.64e12;

export type ValidUnixSeconds = number & { readonly __brand: "ValidUnixSeconds" };

/**
 * Checks for a Unix seconds timestamp a Date can hold — a finite number within ±8.64e12,
 * so fractions and times before 1970 count. Today's millis fit that range too, so it can't
 * tell you a value was passed in the wrong unit. Narrows to the branded
 * `ValidUnixSeconds`, so a `number` that fails the check stays a `number` rather than
 * becoming `never`.
 *
 * @example isValidUnixSeconds(1705276800) // true
 */
export function isValidUnixSeconds(value: unknown): value is ValidUnixSeconds {
  return typeof value === "number" && Math.abs(value) <= MAX_DATE_SECONDS;
}
