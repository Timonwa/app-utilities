import type { ValidationResult } from "./validation-result.js";

/**
 * Checks whether any result in a list of validation results is invalid; a `null` list, and
 * `null` entries in it, count as no errors.
 *
 * @example hasValidationErrors([{ valid: true }, { valid: false, message: "Name is required" }]) // true
 */
export function hasValidationErrors(
  results: ReadonlyArray<ValidationResult | null | undefined> | null | undefined,
): boolean {
  return (results ?? []).some((result) => (result ? !result.valid : false));
}
