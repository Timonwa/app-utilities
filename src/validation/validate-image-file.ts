import type { ValidateFileTypeMessages } from "./validate-file-type.js";
import { validateFileType } from "./validate-file-type.js";
import type { ValidationResult } from "./validation-result.js";

/** The web-safe default; pass your product's own policy to narrow or widen it. */
export const DEFAULT_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
] as const;

export interface ValidateImageFileOptions {
  /** Matched exactly against `file.type`; defaults to `DEFAULT_IMAGE_TYPES`. */
  allowedTypes?: readonly string[];
  /** Names MIME types in messages; extends or overrides `DEFAULT_FILE_TYPE_LABELS`. */
  typeLabels?: Readonly<Record<string, string>>;
  /** Replaces any of `DEFAULT_FILE_TYPE_MESSAGES`; the rest keep the English copy. */
  messages?: Partial<ValidateFileTypeMessages>;
}

/**
 * Validates a file's MIME type against `allowedTypes`, defaulting to the web-safe image set
 * (`DEFAULT_IMAGE_TYPES`: JPEG, PNG, WebP, GIF), as `validateFileType` does — "Select a file"
 * when it is missing, types named by `typeLabels` and wrapped in FSI/PDI (U+2068/U+2069). The
 * type is client-declared, so on a server also check the file's bytes. `messages` replaces the
 * English copy (`DEFAULT_FILE_TYPE_MESSAGES`).
 *
 * @example validateImageFile(new File([], "a.png", { type: "image/png" })) // { valid: true }
 */
export function validateImageFile(
  file: File | null | undefined,
  options: ValidateImageFileOptions = {},
): ValidationResult {
  return validateFileType(file, {
    allowedTypes: options?.allowedTypes ?? DEFAULT_IMAGE_TYPES,
    typeLabels: options?.typeLabels,
    messages: options?.messages,
  });
}
