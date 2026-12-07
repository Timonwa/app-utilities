import {
  readStorageJson,
  resolveStoredValue,
  type StorageItemReadOptions,
} from "./_shared.js";

export interface GetSessionStorageItemOptions<T> {
  /** Returned when the item is missing, unparseable or fails `validate`. */
  defaultValue?: T;
  /** A type guard on the parsed JSON; without it the stored value is trusted as `T`. */
  validate?: (value: unknown) => value is T;
}

/**
 * Gets a JSON item from sessionStorage, or `defaultValue` when it is missing, unparseable or fails
 * `validate`, outside a browser and for a `null` key. Without `validate` the stored JSON is trusted
 * as `T`, so a `Date` comes back as a string; a stored `null` is returned as `null`.
 *
 * @example getSessionStorageItem("checkout-step", { defaultValue: 1 }) // 2 when stored, 1 when unset
 */
export function getSessionStorageItem<T = unknown>(
  key: string | null | undefined,
  options: GetSessionStorageItemOptions<T> & { defaultValue: T },
): T;
export function getSessionStorageItem<T = unknown>(
  key: string | null | undefined,
  options?: GetSessionStorageItemOptions<T> | null,
): T | undefined;
export function getSessionStorageItem(
  key: string | null | undefined,
  options?: StorageItemReadOptions<unknown> | null,
): unknown {
  return resolveStoredValue(readStorageJson("session", key), options);
}
