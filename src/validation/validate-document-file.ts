import type { ValidateFileTypeMessages } from "./validate-file-type.js";
import { validateFileType } from "./validate-file-type.js";
import type { ValidationResult } from "./validation-result.js";

/** Word and PDF; pass your product's own list to change the policy. */
export const DEFAULT_DOCUMENT_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;

export interface ValidateDocumentFileOptions {
  /** Matched exactly against `file.type`; defaults to `DEFAULT_DOCUMENT_TYPES`. */
  allowedTypes?: readonly string[];
  /** Names MIME types in messages; extends or overrides `DEFAULT_FILE_TYPE_LABELS`. */
  typeLabels?: Readonly<Record<string, string>>;
  /** Replaces any of `DEFAULT_FILE_TYPE_MESSAGES`; the rest keep the English copy. */
  messages?: Partial<ValidateFileTypeMessages>;
}

/**
 * Validates a file's MIME type against `allowedTypes`, defaulting to Word and PDF
 * (`DEFAULT_DOCUMENT_TYPES`), as `validateFileType` does — "Select a file" when it is missing,
 * types named by `typeLabels` and wrapped in FSI/PDI (U+2068/U+2069). The type is
 * client-declared, so on a server also check the file's bytes. `messages` replaces the English
 * copy (`DEFAULT_FILE_TYPE_MESSAGES`).
 *
 * @example validateDocumentFile(new File([], "cv.pdf", { type: "application/pdf" })) // { valid: true }
 */
export function validateDocumentFile(
  file: File | null | undefined,
  options: ValidateDocumentFileOptions = {},
): ValidationResult {
  return validateFileType(file, {
    allowedTypes: options?.allowedTypes ?? DEFAULT_DOCUMENT_TYPES,
    typeLabels: options?.typeLabels,
    messages: options?.messages,
  });
}
