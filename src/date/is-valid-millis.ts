// The largest distance from the epoch a Date can hold, in either direction.
const MAX_DATE_MILLIS = 8.64e15;

export type ValidMillis = number & { readonly __brand: "ValidMillis" };

/**
 * Checks for a millis timestamp a Date can hold — a finite number within ±8.64e15, so
 * times before 1970 count. Narrows to the branded `ValidMillis`, so a `number` that fails
 * the check stays a `number` rather than becoming `never`.
 *
 * @example isValidMillis(1705276800000) // true
 */
export function isValidMillis(value: unknown): value is ValidMillis {
  return typeof value === "number" && Math.abs(value) <= MAX_DATE_MILLIS;
}
