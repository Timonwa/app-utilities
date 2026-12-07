import {
  readStorageJson,
  resolveStoredValue,
  type StorageItemReadOptions,
} from "./_shared.js";

export interface GetLocalStorageItemOptions<T> {
  /** Returned when the item is missing, unparseable or fails `validate`. */
  defaultValue?: T;
  /** A type guard on the parsed JSON; without it the stored value is trusted as `T`. */
  validate?: (value: unknown) => value is T;
}

/**
 * Gets a JSON item from localStorage, or `defaultValue` when it is missing, unparseable or fails
 * `validate`, outside a browser and for a `null` key. Without `validate` the stored JSON is trusted
 * as `T`, so a `Date` comes back as a string; a stored `null` is returned as `null`.
 *
 * @example getLocalStorageItem("theme", { defaultValue: "light" }) // "dark" when stored, "light" when unset
 */
export function getLocalStorageItem<T = unknown>(
  key: string | null | undefined,
  options: GetLocalStorageItemOptions<T> & { defaultValue: T },
): T;
export function getLocalStorageItem<T = unknown>(
  key: string | null | undefined,
  options?: GetLocalStorageItemOptions<T> | null,
): T | undefined;
export function getLocalStorageItem(
  key: string | null | undefined,
  options?: StorageItemReadOptions<unknown> | null,
): unknown {
  return resolveStoredValue(readStorageJson("local", key), options);
}
