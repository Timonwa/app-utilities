import { invalid, resolveValidationMessage, valid } from "./_shared.js";
import type { ValidationMessage } from "./validation-message.js";
import type { ValidationResult } from "./validation-result.js";

export interface ValidateUrlMessages {
  invalidFormat: string;
  disallowedProtocol: ValidationMessage<{ protocols: readonly string[] }>;
}

export interface ValidateUrlOptions {
  protocols?: readonly string[];
  messages?: Partial<ValidateUrlMessages>;
}

const DEFAULT_URL_PROTOCOLS = ["http:", "https:"] as const;

const normalizeProtocol = (protocol: string): string => {
  const lowerCased = protocol.toLowerCase();
  return lowerCased.endsWith(":") ? lowerCased : `${lowerCased}:`;
};

function describeProtocols(protocols: readonly string[]): string {
  const names = protocols.map((protocol) => protocol.slice(0, -1));
  if (names.length <= 1) return names[0] ?? "an allowed protocol";
  return `${names.slice(0, -1).join(", ")} or ${names.at(-1)}`;
}

/** The English messages `validateUrl` returns; `protocols` arrive normalized (`"https:"`). */
export const DEFAULT_URL_MESSAGES: Readonly<ValidateUrlMessages> = {
  invalidFormat: "Invalid URL format",
  disallowedProtocol: ({ protocols }) => `URL must use ${describeProtocols(protocols)}`,
};

/**
 * Validates that a string is an absolute URL whose protocol is allowed — `http:` and
 * `https:` unless `protocols` lists others — so a `javascript:`, `data:` or `file:` URL
 * can't reach an `href`. `messages` replaces the English copy (`DEFAULT_URL_MESSAGES`).
 *
 * @example validateUrl("javascript:alert(1)") // { valid: false, message: "URL must use http or https" }
 */
export function validateUrl(
  url: string | null | undefined,
  options: ValidateUrlOptions = {},
): ValidationResult {
  const messages = options?.messages;
  let protocol: string;
  try {
    protocol = new URL(String(url ?? "")).protocol;
  } catch {
    return invalid(messages?.invalidFormat ?? DEFAULT_URL_MESSAGES.invalidFormat);
  }
  const allowed = (options?.protocols ?? DEFAULT_URL_PROTOCOLS).map(normalizeProtocol);
  if (!allowed.includes(protocol)) {
    return invalid(
      resolveValidationMessage(
        messages?.disallowedProtocol ?? DEFAULT_URL_MESSAGES.disallowedProtocol,
        { protocols: allowed },
      ),
    );
  }
  return valid();
}
