import {
  readStorageItemWithExpiry,
  resolveStoredValue,
  type StorageItemReadOptions,
} from "./_shared.js";

export interface GetLocalStorageItemWithExpiryOptions<T> {
  /** Returned when the item is missing, expired or fails `validate`. */
  defaultValue?: T;
  /** A type guard on the parsed JSON; without it the stored value is trusted as `T`. */
  validate?: (value: unknown) => value is T;
}

/**
 * Gets an unexpired item from localStorage, or `defaultValue` when it is missing, expired or fails
 * `validate`, outside a browser and for a `null` key. Expired entries, and any not written by
 * `setLocalStorageItemWithExpiry`, are removed on access. Without `validate` the stored JSON is
 * trusted as `T`, so a `Date` comes back as a string. Never store tokens or personal data here.
 *
 * @example getLocalStorageItemWithExpiry("dismissed-banner", { defaultValue: false }) // true until it expires, then false
 */
export function getLocalStorageItemWithExpiry<T = unknown>(
  key: string | null | undefined,
  options: GetLocalStorageItemWithExpiryOptions<T> & { defaultValue: T },
): T;
export function getLocalStorageItemWithExpiry<T = unknown>(
  key: string | null | undefined,
  options?: GetLocalStorageItemWithExpiryOptions<T> | null,
): T | undefined;
export function getLocalStorageItemWithExpiry(
  key: string | null | undefined,
  options?: StorageItemReadOptions<unknown> | null,
): unknown {
  return resolveStoredValue(readStorageItemWithExpiry("local", key), options);
}
