import { countGraphemes, invalid, resolveValidationMessage, valid } from "./_shared.js";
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

/** The English messages `validateStringLength` returns; pass `messages` to replace any of them. */
export const DEFAULT_STRING_LENGTH_MESSAGES: Readonly<ValidateStringLengthMessages> = {
  tooShort: ({ fieldName, minLength }) =>
    `${fieldName} must be at least ${minLength} characters`,
  tooLong: ({ fieldName, maxLength }) =>
    `${fieldName} must be no more than ${maxLength} characters`,
};

/**
 * Validates that a string's length is within `minLength` and `maxLength`, inclusive, counting
 * user-perceived characters (`"👍👍👍"` is 3); `null` reads as `""`. A missing bound is
 * unbounded and a `NaN` one fails every value. `fieldName` ("Field") names the field in the
 * message, and `messages` replaces `DEFAULT_STRING_LENGTH_MESSAGES`.
 *
 * @example validateStringLength("Ada", { minLength: 5, fieldName: "Name" }) // { valid: false, message: "Name must be at least 5 characters" }
 */
export function validateStringLength(
  value: string | null | undefined,
  options: ValidateStringLengthOptions = {},
): ValidationResult {
  const details: StringLengthDetails = {
    fieldName: options?.fieldName ?? "Field",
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
