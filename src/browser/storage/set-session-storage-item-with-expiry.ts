import { writeStorageItemWithExpiry } from "./_shared.js";

export interface SetSessionStorageItemWithExpiryOptions {
  /** Time to live from now; missing, negative or non-finite writes nothing. */
  expiryMillis: number;
}

/**
 * Sets an item in sessionStorage that expires `expiryMillis` from now, returning `true` when written.
 * Returns `false` and writes nothing outside a browser, for a `null` key, when storage is full or
 * blocked, or when `expiryMillis` is missing, negative or not finite; `undefined` removes the key. Use
 * `setSessionStorageItem` for no expiry, and never store tokens or personal data: any script can read it.
 *
 * @example setSessionStorageItemWithExpiry("draft-title", "Weekly update", { expiryMillis: 1_800_000 }) // true; kept for 30 minutes
 */
export function setSessionStorageItemWithExpiry<T>(
  key: string | null | undefined,
  value: T,
  options: SetSessionStorageItemWithExpiryOptions | null | undefined,
): boolean {
  return writeStorageItemWithExpiry("session", key, value, options?.expiryMillis);
}
