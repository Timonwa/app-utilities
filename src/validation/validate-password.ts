import {
  countGraphemes,
  formatCharacterCount,
  resolveValidationMessage,
} from "./_shared.js";
import type { ValidationMessage } from "./validation-message.js";
import type { ValidationResult } from "./validation-result.js";

export interface ValidatePasswordMessages {
  tooShort: ValidationMessage<{ minLength: number }>;
  missingUppercase: string;
  missingLowercase: string;
  missingNumber: string;
  missingSpecialCharacter: string;
}

export interface ValidatePasswordOptions {
  minLength?: number;
  requireUppercase?: boolean;
  requireLowercase?: boolean;
  requireNumbers?: boolean;
  requireSpecialChars?: boolean;
  messages?: Partial<ValidatePasswordMessages>;
}

/** The English messages `validatePassword` returns; pass `messages` to replace any of them. */
export const DEFAULT_PASSWORD_MESSAGES: Readonly<ValidatePasswordMessages> = {
  tooShort: ({ minLength }) =>
    // A NaN or infinite minimum fails every password, and printing it would tell the user nothing.
    Number.isFinite(minLength)
      ? `Password must be at least ${formatCharacterCount(minLength)}`
      : "Password is not an allowed length",
  missingUppercase: "Password must contain at least one uppercase letter",
  missingLowercase: "Password must contain at least one lowercase letter",
  missingNumber: "Password must contain at least one number",
  missingSpecialCharacter: "Password must contain at least one symbol, like ! or #",
};

/**
 * Password rules, each toggleable, returning every failed rule in `messages` so a form can show
 * the full checklist; `message` is the first. `minLength` (8) counts user-perceived characters
 * like `validateStringLength`, and a `NaN` one fails. Letter and number checks are Unicode-aware
 * (`É`, `٣`), any other character (`-`, space, `£`) is special, and `null` reads as `""`.
 * `options.messages` replaces the English copy (`DEFAULT_PASSWORD_MESSAGES`).
 *
 * @example validatePassword("Password123") // { valid: true, message: undefined, messages: [] }
 */
export function validatePassword(
  password: string | null | undefined,
  options: ValidatePasswordOptions = {},
): ValidationResult & { messages: string[] } {
  const {
    minLength = 8,
    requireUppercase = true,
    requireLowercase = true,
    requireNumbers = true,
    requireSpecialChars = false,
    messages: customMessages,
  } = options ?? {};
  const text = String(password ?? "");
  const pick = <TKey extends keyof ValidatePasswordMessages>(
    key: TKey,
  ): ValidatePasswordMessages[TKey] =>
    customMessages?.[key] ?? DEFAULT_PASSWORD_MESSAGES[key];

  const messages: string[] = [];
  // Negated so a NaN minimum fails closed.
  if (!(countGraphemes(text) >= minLength)) {
    messages.push(resolveValidationMessage(pick("tooShort"), { minLength }));
  }
  if (requireUppercase && !/\p{Lu}/u.test(text)) messages.push(pick("missingUppercase"));
  if (requireLowercase && !/\p{Ll}/u.test(text)) messages.push(pick("missingLowercase"));
  if (requireNumbers && !/\p{N}/u.test(text)) messages.push(pick("missingNumber"));
  if (requireSpecialChars && !/[^\p{L}\p{N}]/u.test(text)) {
    messages.push(pick("missingSpecialCharacter"));
  }

  return { valid: messages.length === 0, message: messages[0], messages };
}
