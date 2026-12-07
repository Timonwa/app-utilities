import { invalid, VALID, type ValidationResult } from "./_shared.js";

export interface ValidateUrlOptions {
  protocols?: readonly string[];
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

/**
 * Validates that a string is an absolute URL whose protocol is allowed — `http:` and
 * `https:` unless `protocols` lists others — so a `javascript:`, `data:` or `file:` URL
 * can't reach an `href`.
 *
 * @example validateUrl("javascript:alert(1)") // { valid: false, message: "URL must use http or https" }
 */
export function validateUrl(
  url: string,
  options: ValidateUrlOptions = {},
): ValidationResult {
  let protocol: string;
  try {
    protocol = new URL(url).protocol;
  } catch {
    return invalid("Invalid URL format");
  }
  const allowed = (options?.protocols ?? DEFAULT_URL_PROTOCOLS).map(normalizeProtocol);
  if (!allowed.includes(protocol)) {
    return invalid(`URL must use ${describeProtocols(allowed)}`);
  }
  return VALID;
}
