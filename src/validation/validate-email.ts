import { invalid, valid } from "./_shared.js";
import type { ValidationResult } from "./validation-result.js";

export interface ValidateEmailMessages {
  /** Returned when the value is missing, empty or whitespace only. */
  required: string;
  /** Returned when the value isn't like `name@domain.tld` or is over 254 characters. */
  invalidFormat: string;
}

export interface ValidateEmailOptions {
  /** Replaces any of `DEFAULT_EMAIL_MESSAGES`; the rest keep the English copy. */
  messages?: Partial<ValidateEmailMessages>;
}

/** The English messages `validateEmail` returns; pass `messages` to replace any of them. */
export const DEFAULT_EMAIL_MESSAGES: Readonly<ValidateEmailMessages> = {
  required: "Enter an email address",
  invalidFormat: "Enter an email address in the correct format, like name@example.com",
};

// Linear because `@` is in neither class; the dot check on the domain happens outside the regex.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;

/**
 * Format-level email check — `something@something.tld`, at most 254 characters. Deliberately
 * loose: the only real validation of an email address is sending mail to it. `messages`
 * replaces the English copy (`DEFAULT_EMAIL_MESSAGES`).
 *
 * @example validateEmail("ada@") // { valid: false, message: "Enter an email address in the correct format, like name@example.com" }
 */
export function validateEmail(
  email: string | null | undefined,
  options: ValidateEmailOptions = {},
): ValidationResult {
  const messages = options?.messages;
  if (!email || email.trim() === "") {
    return invalid(messages?.required ?? DEFAULT_EMAIL_MESSAGES.required);
  }
  const invalidFormat = messages?.invalidFormat ?? DEFAULT_EMAIL_MESSAGES.invalidFormat;
  if (email.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(email)) {
    return invalid(invalidFormat);
  }
  const domain = email.slice(email.indexOf("@") + 1);
  // The domain needs a dot with something on both sides of it.
  if (!domain.slice(1, -1).includes(".")) return invalid(invalidFormat);
  return valid();
}
