import { invalid, resolveValidationMessage, valid } from "./_shared.js";
import type { ValidationMessage } from "./validation-message.js";
import type { ValidationResult } from "./validation-result.js";

export interface ValidateRequiredMessages {
  required: ValidationMessage<{ fieldName: string }>;
}

export interface ValidateRequiredOptions {
  fieldName?: string;
  messages?: Partial<ValidateRequiredMessages>;
}

/** The English messages `validateRequired` returns; pass `messages` to replace them. */
export const DEFAULT_REQUIRED_MESSAGES: Readonly<ValidateRequiredMessages> = {
  required: ({ fieldName }) => `${fieldName} is required`,
};

/**
 * Non-empty check across the shapes a form produces: `undefined`, `null`, a whitespace-only
 * string and an empty array all fail. `fieldName` ("Field") names the field in the message, and
 * `messages` replaces the English copy (`DEFAULT_REQUIRED_MESSAGES`).
 *
 * @example validateRequired("  ", { fieldName: "Name" }) // { valid: false, message: "Name is required" }
 */
export function validateRequired(
  value: unknown,
  options: ValidateRequiredOptions = {},
): ValidationResult {
  const isMissing =
    value === undefined ||
    value === null ||
    (typeof value === "string" && value.trim() === "") ||
    (Array.isArray(value) && value.length === 0);
  if (!isMissing) return valid();
  return invalid(
    resolveValidationMessage(
      options?.messages?.required ?? DEFAULT_REQUIRED_MESSAGES.required,
      { fieldName: options?.fieldName ?? "Field" },
    ),
  );
}
