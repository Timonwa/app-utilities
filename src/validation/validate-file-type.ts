import { invalid, resolveValidationMessage, valid } from "./_shared.js";
import type { ValidationMessage } from "./validation-message.js";
import type { ValidationResult } from "./validation-result.js";

export interface ValidateFileTypeMessages {
  invalidType: ValidationMessage<{ fileType: string; allowedTypes: readonly string[] }>;
}

export interface ValidateFileTypeOptions {
  allowedTypes: readonly string[];
  messages?: Partial<ValidateFileTypeMessages>;
}

/** The English messages the file-type validators return; pass `messages` to replace them. */
export const DEFAULT_FILE_TYPE_MESSAGES: Readonly<ValidateFileTypeMessages> = {
  invalidType: ({ fileType, allowedTypes }) =>
    `Invalid file type: ${fileType}. Allowed types: ${allowedTypes.join(", ")}`,
};

/**
 * Validates a file's MIME type against `allowedTypes`; a `null` file or list reads as empty,
 * so it is invalid. The type is client-declared, so on a server also check the file's bytes.
 * `messages` replaces the English copy (`DEFAULT_FILE_TYPE_MESSAGES`).
 *
 * @example validateFileType(new File([], "a.gif", { type: "image/gif" }), { allowedTypes: ["image/png"] }) // { valid: false, message: "Invalid file type: image/gif. Allowed types: image/png" }
 */
export function validateFileType(
  file: File | null | undefined,
  options: ValidateFileTypeOptions,
): ValidationResult {
  const fileType = String(file?.type ?? "");
  const allowedTypes = options?.allowedTypes ?? [];
  if (allowedTypes.includes(fileType)) return valid();
  return invalid(
    resolveValidationMessage(
      options?.messages?.invalidType ?? DEFAULT_FILE_TYPE_MESSAGES.invalidType,
      { fileType, allowedTypes },
    ),
  );
}
