import { formatSizeLimit, invalid, resolveValidationMessage, valid } from "./_shared.js";
import type { ValidationMessage } from "./validation-message.js";
import type { ValidationResult } from "./validation-result.js";

export interface ValidateFileSizeMessages {
  /** Returned when the file is over `maxSizeBytes` or the limit is invalid; receives
   *  `{ sizeBytes, maxSizeBytes }`, `maxSizeBytes` `NaN` when unset. */
  tooLarge: ValidationMessage<{ sizeBytes: number; maxSizeBytes: number }>;
}

export interface ValidateFileSizeOptions {
  /** In bytes, inclusive; unset, `NaN` or negative fails every file. */
  maxSizeBytes: number;
  /** Replaces any of `DEFAULT_FILE_SIZE_MESSAGES`; the rest keep the English copy. */
  messages?: Partial<ValidateFileSizeMessages>;
}

/** The English messages the file-size validators return; `maxSizeBytes` may be `NaN` when unset. */
export const DEFAULT_FILE_SIZE_MESSAGES: Readonly<ValidateFileSizeMessages> = {
  tooLarge: ({ maxSizeBytes }) =>
    // A missing, NaN or negative limit fails every file; printing it would tell the user nothing.
    maxSizeBytes >= 0
      ? `The selected file must be no larger than ${formatSizeLimit(maxSizeBytes)}`
      : "The selected file can't be accepted",
};

/**
 * Validates that a file is no larger than `maxSizeBytes` bytes. `0` allows only empty files, and
 * a missing or invalid limit (`NaN`, negative) fails every file rather than none. A `null` file
 * reads as empty, so pair it with `validateRequired` when the file is mandatory. The default
 * copy gives the limit in the unit it fits ("1000 B", "5 MB"); `messages` replaces it.
 *
 * @example validateFileSize(new File(["hello"], "a.txt"), { maxSizeBytes: 1024 }) // { valid: true }
 */
export function validateFileSize(
  file: File | null | undefined,
  options: ValidateFileSizeOptions,
): ValidationResult {
  const sizeBytes = file?.size ?? 0;
  const maxSizeBytes = Number(options?.maxSizeBytes ?? Number.NaN);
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
