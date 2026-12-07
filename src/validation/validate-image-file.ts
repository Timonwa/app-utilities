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
  allowedTypes?: readonly string[];
  messages?: Partial<ValidateFileTypeMessages>;
}

/**
 * Validates a file's MIME type against `allowedTypes`, defaulting to the web-safe image set
 * (`DEFAULT_IMAGE_TYPES`: JPEG, PNG, WebP, GIF); a `null` file is invalid. The type is
 * client-declared, so on a server also check the file's bytes. `messages` replaces the English
 * copy (`DEFAULT_FILE_TYPE_MESSAGES`).
 *
 * @example validateImageFile(new File([], "a.png", { type: "image/png" })) // { valid: true }
 */
export function validateImageFile(
  file: File | null | undefined,
  options: ValidateImageFileOptions = {},
): ValidationResult {
  return validateFileType(file, {
    allowedTypes: options?.allowedTypes ?? DEFAULT_IMAGE_TYPES,
    messages: options?.messages,
  });
}
