import { formatMegabytes, invalid, resolveValidationMessage, valid } from "./_shared.js";
import type { ValidationMessage } from "./validation-message.js";
import type { ValidationResult } from "./validation-result.js";

export interface ValidateFileSizeMessages {
  tooLarge: ValidationMessage<{ sizeBytes: number; maxSizeBytes: number }>;
}

export interface ValidateFileSizeOptions {
  maxSizeBytes: number;
  messages?: Partial<ValidateFileSizeMessages>;
}

/** The English messages the file-size validators return; pass `messages` to replace them. */
export const DEFAULT_FILE_SIZE_MESSAGES: Readonly<ValidateFileSizeMessages> = {
  tooLarge: ({ maxSizeBytes }) =>
    `File size must be no larger than ${formatMegabytes(maxSizeBytes)} MB`,
};

/**
 * Validates that a file is no larger than `maxSizeBytes` bytes. `0` allows only empty files, and
 * a limit that isn't a number (`NaN`) fails every file rather than none. A `null` file reads as
 * empty, so pair it with `validateRequired` when the file is mandatory. `messages` replaces the
 * English copy (`DEFAULT_FILE_SIZE_MESSAGES`).
 *
 * @example validateFileSize(new File(["hello"], "a.txt"), { maxSizeBytes: 1024 }) // { valid: true }
 */
export function validateFileSize(
  file: File | null | undefined,
  options: ValidateFileSizeOptions,
): ValidationResult {
  const sizeBytes = file?.size ?? 0;
  const maxSizeBytes = Number(options?.maxSizeBytes);
  // Negated so a NaN limit fails closed instead of letting any size through.
  if (!(sizeBytes <= maxSizeBytes)) {
    return invalid(
      resolveValidationMessage(
        options?.messages?.tooLarge ?? DEFAULT_FILE_SIZE_MESSAGES.tooLarge,
        { sizeBytes, maxSizeBytes },
      ),
    );
  }
  return valid();
}
