import { invalid, valid } from "./_shared.js";
import type { ValidationResult } from "./validation-result.js";

export interface ValidateEmailMessages {
  required: string;
  invalidFormat: string;
}

export interface ValidateEmailOptions {
  messages?: Partial<ValidateEmailMessages>;
}

/** The English messages `validateEmail` returns; pass `messages` to replace any of them. */
export const DEFAULT_EMAIL_MESSAGES: Readonly<ValidateEmailMessages> = {
  required: "Email is required",
  invalidFormat: "Invalid email format",
};

// Linear because `@` is in neither class; the dot check on the domain happens outside the regex.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;

/**
 * Format-level email check — `something@something.tld`, at most 254 characters. Deliberately
 * loose: the only real validation of an email address is sending mail to it. `messages`
 * replaces the English copy (`DEFAULT_EMAIL_MESSAGES`).
 *
 * @example validateEmail("test@example.com") // { valid: true }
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
