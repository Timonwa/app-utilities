import {
  countGraphemes,
  formatCharacterCount,
  invalid,
  isolateText,
  readFieldName,
  resolveValidationMessage,
  valid,
} from "./_shared.js";
import type { ValidationMessage } from "./validation-message.js";
import type { ValidationResult } from "./validation-result.js";

type StringLengthDetails = { fieldName: string; minLength: number; maxLength: number };

export interface ValidateStringLengthMessages {
  tooShort: ValidationMessage<StringLengthDetails>;
  tooLong: ValidationMessage<StringLengthDetails>;
}

export interface ValidateStringLengthOptions {
  minLength?: number;
  maxLength?: number;
  fieldName?: string;
  messages?: Partial<ValidateStringLengthMessages>;
}

function describeLengthLimit(fieldName: string, rule: string, limit: number): string {
  // A NaN or infinite bound fails every value, and printing it would tell the user nothing.
  if (!Number.isFinite(limit)) {
    return fieldName
      ? `${isolateText(fieldName)} is not an allowed length`
      : "Enter text of an allowed length";
  }
  const count = formatCharacterCount(limit);
  return fieldName
    ? `${isolateText(fieldName)} must be ${rule} ${count}`
    : `Enter ${rule} ${count}`;
}

/** The English messages `validateStringLength` returns; `fieldName` arrives as `""` when none was given. */
export const DEFAULT_STRING_LENGTH_MESSAGES: Readonly<ValidateStringLengthMessages> = {
  tooShort: ({ fieldName, minLength }) =>
    describeLengthLimit(fieldName, "at least", minLength),
  tooLong: ({ fieldName, maxLength }) =>
    describeLengthLimit(fieldName, "no more than", maxLength),
};

/**
 * Validates that a string's length is within `minLength` and `maxLength`, inclusive, counting
 * user-perceived characters (`"👍👍👍"` is 3); `null` reads as `""`. A missing bound is
 * unbounded and a `NaN` one fails every value. `fieldName` names the field in the message, and
 * `messages` replaces `DEFAULT_STRING_LENGTH_MESSAGES`. The default copy wraps `fieldName` in
 * FSI/PDI (U+2068/U+2069) so right-to-left text keeps its place.
 *
 * @example validateStringLength("Ada", { minLength: 5 }) // { valid: false, message: "Enter at least 5 characters" }
 */
export function validateStringLength(
  value: string | null | undefined,
  options: ValidateStringLengthOptions = {},
): ValidationResult {
  const details: StringLengthDetails = {
    fieldName: readFieldName(options?.fieldName),
    minLength: options?.minLength ?? 0,
    maxLength: options?.maxLength ?? Number.POSITIVE_INFINITY,
  };
  const length = countGraphemes(String(value ?? ""));
  const messages = options?.messages;

  // Negated comparisons so a NaN bound fails closed.
  if (!(length >= details.minLength)) {
    return invalid(
      resolveValidationMessage(
        messages?.tooShort ?? DEFAULT_STRING_LENGTH_MESSAGES.tooShort,
        details,
      ),
    );
  }
  if (!(length <= details.maxLength)) {
    return invalid(
      resolveValidationMessage(
        messages?.tooLong ?? DEFAULT_STRING_LENGTH_MESSAGES.tooLong,
        details,
      ),
    );
  }
  return valid();
}
