import {
  invalid,
  isolateText,
  readFieldName,
  resolveValidationMessage,
  valid,
} from "./_shared.js";
import type { ValidationMessage } from "./validation-message.js";
import type { ValidationResult } from "./validation-result.js";

export interface ValidateRequiredMessages {
  /** Returned for `null`, `undefined`, blank text or `[]`; receives `{ fieldName }`. */
  required: ValidationMessage<{ fieldName: string }>;
}

export interface ValidateRequiredOptions {
  /** Names the field in messages; message functions get `""` when unset or blank. */
  fieldName?: string;
  /** Replaces any of `DEFAULT_REQUIRED_MESSAGES`; the rest keep the English copy. */
  messages?: Partial<ValidateRequiredMessages>;
}

/** The English messages `validateRequired` returns; `fieldName` arrives as `""` when none was given. */
export const DEFAULT_REQUIRED_MESSAGES: Readonly<ValidateRequiredMessages> = {
  required: ({ fieldName }) =>
    fieldName ? `${isolateText(fieldName)} is required` : "Complete this field",
};

/**
 * Non-empty check across the shapes a form produces: `undefined`, `null`, a whitespace-only
 * string and an empty array all fail. `fieldName` names the field in the message ("Complete
 * this field" without one), and `messages` replaces `DEFAULT_REQUIRED_MESSAGES`. The default
 * copy wraps `fieldName` in FSI/PDI (U+2068/U+2069) so right-to-left text keeps its place.
 *
 * @example validateRequired("  ") // { valid: false, message: "Complete this field" }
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
      { fieldName: readFieldName(options?.fieldName) },
    ),
  );
}
