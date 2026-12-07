import {
  formatBound,
  invalid,
  isolateText,
  readFieldName,
  resolveValidationMessage,
  valid,
} from "./_shared.js";
import type { ValidationMessage } from "./validation-message.js";
import type { ValidationResult } from "./validation-result.js";

type NumberRangeDetails = { fieldName: string; min: number; max: number };

export interface ValidateNumberRangeMessages {
  /** Returned unless the value is a finite number; receives `{ fieldName, min, max }`. */
  notNumber: ValidationMessage<NumberRangeDetails>;
  /** Returned when the value is below `min`; receives `{ fieldName, min, max }`, an unset
   *  bound as `-Infinity` or `Infinity`. */
  tooSmall: ValidationMessage<NumberRangeDetails>;
  /** Returned when the value is above `max`; receives `{ fieldName, min, max }`, an unset
   *  bound as `-Infinity` or `Infinity`. */
  tooLarge: ValidationMessage<NumberRangeDetails>;
}

export interface ValidateNumberRangeOptions {
  /** Inclusive; unset means no lower bound, and `NaN` fails every value. */
  min?: number;
  /** Inclusive; unset means no upper bound, and `NaN` fails every value. */
  max?: number;
  /** Names the field in messages; message functions get `""` when unset or blank. */
  fieldName?: string;
  /** Replaces any of `DEFAULT_NUMBER_RANGE_MESSAGES`; the rest keep the English copy. */
  messages?: Partial<ValidateNumberRangeMessages>;
}

// One sentence for both bounds, so the user learns the whole range at once.
function describeRange({ fieldName, min, max }: NumberRangeDetails): string {
  const subject = fieldName ? `${isolateText(fieldName)} must be` : "Enter a number";
  const hasMin = Number.isFinite(min);
  const hasMax = Number.isFinite(max);
  // A bound that fails every value (NaN, min Infinity) makes naming the other bound mislead.
  const failsEverything =
    Number.isNaN(min) ||
    Number.isNaN(max) ||
    min === Number.POSITIVE_INFINITY ||
    max === Number.NEGATIVE_INFINITY;
  if (failsEverything || (!hasMin && !hasMax)) {
    return fieldName
      ? `${isolateText(fieldName)} must be in the allowed range`
      : "Enter a number in the allowed range";
  }
  if (hasMin && hasMax) {
    return `${subject} between ${formatBound(min)} and ${formatBound(max)}`;
  }
  const joiner = fieldName ? "" : " that is";
  return hasMin
    ? `${subject}${joiner} ${formatBound(min)} or more`
    : `${subject}${joiner} ${formatBound(max)} or less`;
}

/** The English messages `validateNumberRange` returns; `fieldName` arrives as `""` when none was given. */
export const DEFAULT_NUMBER_RANGE_MESSAGES: Readonly<ValidateNumberRangeMessages> = {
  notNumber: ({ fieldName }) =>
    fieldName ? `${isolateText(fieldName)} must be a number` : "Enter a number",
  tooSmall: describeRange,
  tooLarge: describeRange,
};

/**
 * Validates that a number is within `min` and `max`, inclusive; `NaN` and infinities (a failed
 * `Number("abc")`) are invalid. A missing bound is unbounded and a `NaN` one fails every value.
 * The default copy names the whole range with en-US digits ("1,000,000"), wraps `fieldName` in
 * FSI/PDI (U+2068/U+2069) so right-to-left text keeps its place, and `messages` replaces it.
 *
 * @example validateNumberRange(12, { min: 1, max: 10 }) // { valid: false, message: "Enter a number between 1 and 10" }
 */
export function validateNumberRange(
  value: number | null | undefined,
  options: ValidateNumberRangeOptions = {},
): ValidationResult {
  const details: NumberRangeDetails = {
    fieldName: readFieldName(options?.fieldName),
    min: options?.min ?? Number.NEGATIVE_INFINITY,
    max: options?.max ?? Number.POSITIVE_INFINITY,
  };
  const messages = options?.messages;

  if (typeof value !== "number" || !Number.isFinite(value)) {
    return invalid(
      resolveValidationMessage(
        messages?.notNumber ?? DEFAULT_NUMBER_RANGE_MESSAGES.notNumber,
        details,
      ),
    );
  }
  // Negated comparisons so a NaN bound fails closed.
  if (!(value >= details.min)) {
    return invalid(
      resolveValidationMessage(
        messages?.tooSmall ?? DEFAULT_NUMBER_RANGE_MESSAGES.tooSmall,
        details,
      ),
    );
  }
  if (!(value <= details.max)) {
    return invalid(
      resolveValidationMessage(
        messages?.tooLarge ?? DEFAULT_NUMBER_RANGE_MESSAGES.tooLarge,
        details,
      ),
    );
  }
  return valid();
}
