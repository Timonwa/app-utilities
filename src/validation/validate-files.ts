import type { ValidationResult } from "./validation-result.js";

/**
 * Runs one validator over a list of files, returning a result per file in the same order; a
 * `null` list reads as `[]`.
 *
 * @example validateFiles([new File([], "a.png", { type: "image/png" })], validateImageFile) // [{ valid: true }]
 */
export function validateFiles(
  files: readonly File[] | null | undefined,
  validator: (file: File) => ValidationResult,
): ValidationResult[] {
  return (files ?? []).map((file) => validator(file));
}
