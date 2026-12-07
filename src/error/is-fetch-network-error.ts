// The TypeError messages each runtime gives `fetch` when no response arrived.
const NETWORK_ERROR_MESSAGES = new Set([
  "network error", // Chrome
  "Failed to fetch", // Chrome
  "NetworkError when attempting to fetch resource.", // Firefox
  "The Internet connection appears to be offline.", // Safari 16
  "Network request failed", // cross-fetch, React Native
  "fetch failed", // Node (undici)
  "terminated", // Node (undici), connection dropped mid-body
  " A network error occurred.", // Bun
  "Network connection lost", // Cloudflare Workers
]);

// The tag check, not instanceof, so errors from another realm (iframe, vm) still match.
const hasErrorTag = (value: unknown): value is Error =>
  Object.prototype.toString.call(value) === "[object Error]";

const hasWrappedPrefix = (message: string, prefix: string): boolean =>
  message.startsWith(`${prefix} (`) && message.endsWith(")");

/**
 * Whether an error is `fetch` failing to get any response — offline, DNS failure,
 * connection refused or dropped — across Chrome, Firefox, Safari, Node, Deno, Bun and
 * Cloudflare Workers, which each word it differently. HTTP error statuses do not count
 * (fetch resolves those), nor do aborts and timeouts. Browsers deliberately report a
 * CORS rejection the same way, so it matches too.
 *
 * @example isFetchNetworkError(new TypeError("Failed to fetch")) // true
 */
export function isFetchNetworkError(error: unknown): boolean {
  if (
    !hasErrorTag(error) ||
    error.name !== "TypeError" ||
    typeof error.message !== "string"
  ) {
    return false;
  }
  const { message, stack } = error;

  // Safari 17+ uses a generic "Load failed"; only a network failure arrives without a stack.
  if (message === "Load failed" || hasWrappedPrefix(message, "Load failed")) {
    return stack === undefined;
  }
  if (message.startsWith("error sending request for url")) return true; // Deno
  if (hasWrappedPrefix(message, "Failed to fetch")) return true;
  return NETWORK_ERROR_MESSAGES.has(message);
}
