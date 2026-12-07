import { invalid, resolveValidationMessage, valid } from "./_shared.js";
import type { ValidationMessage } from "./validation-message.js";
import type { ValidationResult } from "./validation-result.js";

type NumberRangeDetails = { fieldName: string; min: number; max: number };

export interface ValidateNumberRangeMessages {
  notNumber: ValidationMessage<NumberRangeDetails>;
  tooSmall: ValidationMessage<NumberRangeDetails>;
  tooLarge: ValidationMessage<NumberRangeDetails>;
}

export interface ValidateNumberRangeOptions {
  min?: number;
  max?: number;
  fieldName?: string;
  messages?: Partial<ValidateNumberRangeMessages>;
}

/** The English messages `validateNumberRange` returns; pass `messages` to replace any of them. */
export const DEFAULT_NUMBER_RANGE_MESSAGES: Readonly<ValidateNumberRangeMessages> = {
  notNumber: ({ fieldName }) => `${fieldName} must be a number`,
  tooSmall: ({ fieldName, min }) => `${fieldName} must be at least ${min}`,
  tooLarge: ({ fieldName, max }) => `${fieldName} must be no more than ${max}`,
};

/**
 * Validates that a number is within `min` and `max`, inclusive; `NaN` and infinities (a failed
 * `Number("abc")`) are invalid. A missing bound is unbounded and a `NaN` one fails every value.
 * `fieldName` ("Value") names the field in the message, and `messages` replaces
 * `DEFAULT_NUMBER_RANGE_MESSAGES`.
 *
 * @example validateNumberRange(12, { min: 1, max: 10, fieldName: "Guests" }) // { valid: false, message: "Guests must be no more than 10" }
 */
export function validateNumberRange(
  value: number | null | undefined,
  options: ValidateNumberRangeOptions = {},
): ValidationResult {
  const details: NumberRangeDetails = {
    fieldName: options?.fieldName ?? "Value",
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
