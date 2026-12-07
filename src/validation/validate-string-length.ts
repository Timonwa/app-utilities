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
  /** Returned when the text is shorter than `minLength`; receives `{ fieldName,
   *  minLength, maxLength }`, an unset `maxLength` as `Infinity`. */
  tooShort: ValidationMessage<StringLengthDetails>;
  /** Returned when the text is longer than `maxLength`; receives `{ fieldName,
   *  minLength, maxLength }`, an unset `maxLength` as `Infinity`. */
  tooLong: ValidationMessage<StringLengthDetails>;
}

export interface ValidateStringLengthOptions {
  /** Inclusive, user-perceived characters; defaults to `0`, `NaN` fails every value. */
  minLength?: number;
  /** Inclusive, user-perceived characters; unset is no limit, `NaN` fails every value. */
  maxLength?: number;
  /** Names the field in messages; message functions get `""` when unset or blank. */
  fieldName?: string;
  /** Replaces any of `DEFAULT_STRING_LENGTH_MESSAGES`; the rest keep the English copy. */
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
