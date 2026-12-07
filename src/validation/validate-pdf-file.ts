import type { ValidateFileTypeMessages } from "./validate-file-type.js";
import { validateFileType } from "./validate-file-type.js";
import type { ValidationResult } from "./validation-result.js";

export interface ValidatePdfFileOptions {
  messages?: Partial<ValidateFileTypeMessages>;
}

/**
 * Validates that a file's MIME type is `application/pdf`; a `null` file is invalid. The type is
 * client-declared, so on a server also check the file's bytes. `messages` replaces the English
 * copy (`DEFAULT_FILE_TYPE_MESSAGES`).
 *
 * @example validatePdfFile(new File([], "cv.pdf", { type: "application/pdf" })) // { valid: true }
 */
export function validatePdfFile(
  file: File | null | undefined,
  options: ValidatePdfFileOptions = {},
): ValidationResult {
  return validateFileType(file, {
    allowedTypes: ["application/pdf"],
    messages: options?.messages,
  });
}
