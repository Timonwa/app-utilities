import { invalid, joinWithOr, resolveValidationMessage, valid } from "./_shared.js";
import type { ValidationMessage } from "./validation-message.js";
import type { ValidationResult } from "./validation-result.js";

type UrlDetails = { protocols: readonly string[] };

export interface ValidateUrlMessages {
  /** Returned when it isn't an absolute URL; receives normalized `{ protocols }`. */
  invalidFormat: ValidationMessage<UrlDetails>;
  /** Returned when the protocol isn't allowed; receives normalized `{ protocols }`. */
  disallowedProtocol: ValidationMessage<UrlDetails>;
}

export interface ValidateUrlOptions {
  /** Case-insensitive, colon optional; defaults to `http:` and `https:`. */
  protocols?: readonly string[];
  /** Replaces any of `DEFAULT_URL_MESSAGES`; the rest keep the English copy. */
  messages?: Partial<ValidateUrlMessages>;
}

const DEFAULT_URL_PROTOCOLS = ["http:", "https:"] as const;
// The URL standard's special schemes, the ones written with `//` after the colon.
const SLASHED_PROTOCOLS = new Set(["ftp:", "file:", "http:", "https:", "ws:", "wss:"]);
const WEB_PROTOCOLS = new Set(["http:", "https:"]);

const normalizeProtocol = (protocol: string): string => {
  const lowerCased = protocol.toLowerCase();
  return lowerCased.endsWith(":") ? lowerCased : `${lowerCased}:`;
};

// What the address has to start with: `"http:// or https://"`, `"mailto:"`.
const describeStarts = (protocols: readonly string[]): string =>
  joinWithOr(
    protocols.map((protocol) =>
      SLASHED_PROTOCOLS.has(protocol) ? `${protocol}//` : protocol,
    ),
  );

const isWebOnly = (protocols: readonly string[]): boolean =>
  protocols.every((protocol) => WEB_PROTOCOLS.has(protocol));

/** The English messages `validateUrl` returns; `protocols` arrive normalized (`"https:"`). */
export const DEFAULT_URL_MESSAGES: Readonly<ValidateUrlMessages> = {
  invalidFormat: ({ protocols }) => {
    if (protocols.includes("https:")) {
      return "Enter a full web address, starting with https://";
    }
    if (protocols.length === 0) return "Enter a full address";
    const noun = isWebOnly(protocols) ? "web address" : "address";
    return `Enter a full ${noun}, starting with ${describeStarts(protocols)}`;
  },
  disallowedProtocol: ({ protocols }) => {
    if (protocols.length === 0) return "Enter an address that uses an allowed protocol";
    const noun = isWebOnly(protocols) ? "a web address" : "an address";
    return `Enter ${noun} that starts with ${describeStarts(protocols)}`;
  },
};

/**
 * Validates that a string is an absolute URL whose protocol is allowed — `http:` and
 * `https:` unless `protocols` lists others — so a `javascript:`, `data:` or `file:` URL
 * can't reach an `href`. `messages` replaces the English copy (`DEFAULT_URL_MESSAGES`).
 *
 * @example validateUrl("javascript:alert(1)") // { valid: false, message: "Enter a web address that starts with http:// or https://" }
 */
export function validateUrl(
  url: string | null | undefined,
  options: ValidateUrlOptions = {},
): ValidationResult {
  const messages = options?.messages;
  const allowed = (options?.protocols ?? DEFAULT_URL_PROTOCOLS).map(normalizeProtocol);
  let protocol: string;
  try {
    protocol = new URL(String(url ?? "")).protocol;
  } catch {
    return invalid(
      resolveValidationMessage(
        messages?.invalidFormat ?? DEFAULT_URL_MESSAGES.invalidFormat,
        { protocols: allowed },
      ),
    );
  }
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
