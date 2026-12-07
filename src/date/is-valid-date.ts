export type ValidDate = Date & { readonly __brand: "ValidDate" };

/**
 * Checks for a Date holding a real instant — `false` for an Invalid Date, `null` and
 * anything that isn't a Date. Narrows to the branded `ValidDate`, so a `Date` that fails
 * the check stays a `Date` rather than becoming `never`.
 *
 * @example isValidDate(new Date("invalid")) // false
 */
export function isValidDate(date: unknown): date is ValidDate {
  return date instanceof Date && !Number.isNaN(date.getTime());
}
