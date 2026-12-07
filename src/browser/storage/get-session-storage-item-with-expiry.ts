import {
  readStorageItemWithExpiry,
  resolveStoredValue,
  type StorageItemReadOptions,
} from "./_shared.js";

export interface GetSessionStorageItemWithExpiryOptions<T> {
  /** Returned when the item is missing, expired or fails `validate`. */
  defaultValue?: T;
  /** A type guard on the parsed JSON; without it the stored value is trusted as `T`. */
  validate?: (value: unknown) => value is T;
}

/**
 * Gets an unexpired item from sessionStorage, or `defaultValue` when it is missing, expired or fails
 * `validate`, outside a browser and for a `null` key. Expired entries, and any not written by
 * `setSessionStorageItemWithExpiry`, are removed on access. Without `validate` the stored JSON is
 * trusted as `T`, so a `Date` comes back as a string. Never store tokens or personal data here.
 *
 * @example getSessionStorageItemWithExpiry("draft-title", { defaultValue: "" }) // "Weekly update" until it expires, then ""
 */
export function getSessionStorageItemWithExpiry<T = unknown>(
  key: string | null | undefined,
  options: GetSessionStorageItemWithExpiryOptions<T> & { defaultValue: T },
): T;
export function getSessionStorageItemWithExpiry<T = unknown>(
  key: string | null | undefined,
  options?: GetSessionStorageItemWithExpiryOptions<T> | null,
): T | undefined;
export function getSessionStorageItemWithExpiry(
  key: string | null | undefined,
  options?: StorageItemReadOptions<unknown> | null,
): unknown {
  return resolveStoredValue(readStorageItemWithExpiry("session", key), options);
}
