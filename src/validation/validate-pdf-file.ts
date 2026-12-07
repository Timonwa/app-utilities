import type { ValidateFileTypeMessages } from "./validate-file-type.js";
import { validateFileType } from "./validate-file-type.js";
import type { ValidationResult } from "./validation-result.js";

export interface ValidatePdfFileOptions {
  /** Names MIME types in messages; extends or overrides `DEFAULT_FILE_TYPE_LABELS`. */
  typeLabels?: Readonly<Record<string, string>>;
  /** Replaces any of `DEFAULT_FILE_TYPE_MESSAGES`; the rest keep the English copy. */
  messages?: Partial<ValidateFileTypeMessages>;
}

/**
 * Validates that a file's MIME type is `application/pdf`, as `validateFileType` does — "Select a
 * file" when it is missing, types named by `typeLabels` and wrapped in FSI/PDI
 * (U+2068/U+2069). The type is client-declared, so on a server also check the file's bytes.
 * `messages` replaces the English copy (`DEFAULT_FILE_TYPE_MESSAGES`).
 *
 * @example validatePdfFile(new File([], "cv.pdf", { type: "application/pdf" })) // { valid: true }
 */
export function validatePdfFile(
  file: File | null | undefined,
  options: ValidatePdfFileOptions = {},
): ValidationResult {
  return validateFileType(file, {
    allowedTypes: ["application/pdf"],
    typeLabels: options?.typeLabels,
    messages: options?.messages,
  });
}
