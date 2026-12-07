import { invalid, VALID, type ValidationResult } from "./_shared.js";

// Linear because `@` is in neither class; the dot check on the domain happens outside the regex.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;

/**
 * Format-level email check — `something@something.tld`, at most 254 characters. Deliberately
 * loose: the only real validation of an email address is sending mail to it.
 *
 * @example validateEmail("test@example.com") // { valid: true }
 */
export function validateEmail(email: string): ValidationResult {
  if (!email || email.trim() === "") return invalid("Email is required");
  if (email.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(email)) {
    return invalid("Invalid email format");
  }
  const domain = email.slice(email.indexOf("@") + 1);
  // The domain needs a dot with something on both sides of it.
  if (!domain.slice(1, -1).includes(".")) return invalid("Invalid email format");
  return VALID;
}
