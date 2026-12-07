import { writeStorageItemWithExpiry } from "./_shared.js";

export interface SetLocalStorageItemWithExpiryOptions {
  /** Time to live from now; missing, negative or non-finite writes nothing. */
  expiryMillis: number;
}

/**
 * Sets an item in localStorage that expires `expiryMillis` from now, returning `true` when written.
 * Returns `false` and writes nothing outside a browser, for a `null` key, when storage is full or
 * blocked, or when `expiryMillis` is missing, negative or not finite; `undefined` removes the key. Use
 * `setLocalStorageItem` for no expiry, and never store tokens or personal data: any script can read it.
 *
 * @example setLocalStorageItemWithExpiry("dismissed-banner", true, { expiryMillis: 86_400_000 }) // true; hidden for a day
 */
export function setLocalStorageItemWithExpiry<T>(
  key: string | null | undefined,
  value: T,
  options: SetLocalStorageItemWithExpiryOptions | null | undefined,
): boolean {
  return writeStorageItemWithExpiry("local", key, value, options?.expiryMillis);
}
