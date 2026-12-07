# `browser/storage`

[← All modules](../README.md)

Read and write `localStorage` and `sessionStorage` as JSON, with optional expiry, safely during server rendering. Import from `@timonwa/app-utilities/browser`.

A typical use:

```ts
// Any script on the page can read web storage: never store tokens or personal data in it.
setLocalStorageItemWithExpiry("dismissed-banner", true, { expiryMillis: 86_400_000 }); // hide it for a day
const isBannerDismissed = getLocalStorageItemWithExpiry("dismissed-banner", {
  defaultValue: false,
}); // false once expired or on the server
```

## Functions

[`clearLocalStorage`](#clearlocalstorage) · [`clearSessionStorage`](#clearsessionstorage) · [`getLocalStorageItem`](#getlocalstorageitem) · [`getLocalStorageItemWithExpiry`](#getlocalstorageitemwithexpiry) · [`getLocalStorageKeys`](#getlocalstoragekeys) · [`getLocalStorageSize`](#getlocalstoragesize) · [`getSessionStorageItem`](#getsessionstorageitem) · [`getSessionStorageItemWithExpiry`](#getsessionstorageitemwithexpiry) · [`getSessionStorageKeys`](#getsessionstoragekeys) · [`getSessionStorageSize`](#getsessionstoragesize) · [`hasLocalStorageItem`](#haslocalstorageitem) · [`hasSessionStorageItem`](#hassessionstorageitem) · [`isLocalStorageAvailable`](#islocalstorageavailable) · [`isSessionStorageAvailable`](#issessionstorageavailable) · [`removeLocalStorageItem`](#removelocalstorageitem) · [`removeSessionStorageItem`](#removesessionstorageitem) · [`setLocalStorageItem`](#setlocalstorageitem) · [`setLocalStorageItemWithExpiry`](#setlocalstorageitemwithexpiry) · [`setSessionStorageItem`](#setsessionstorageitem) · [`setSessionStorageItemWithExpiry`](#setsessionstorageitemwithexpiry)

### `clearLocalStorage`

Removes every item from localStorage. Does nothing outside a browser or where the browser blocks storage.

```ts
clearLocalStorage(): void
```

Example:

```ts
clearLocalStorage(); // getLocalStorageKeys() is now []
```

### `clearSessionStorage`

Removes every item from sessionStorage. Does nothing outside a browser or where the browser blocks storage.

```ts
clearSessionStorage(): void
```

Example:

```ts
clearSessionStorage(); // getSessionStorageKeys() is now []
```

### `getLocalStorageItem`

Gets a JSON item from localStorage, or `defaultValue` when it is missing, unparseable or fails `validate`, outside a browser and for a `null` key. Without `validate` the stored JSON is trusted as `T`, so a `Date` comes back as a string; a stored `null` is returned as `null`.

```ts
getLocalStorageItem<T = unknown>(key: string | null | undefined, options: GetLocalStorageItemOptions<T> & { defaultValue: T }): T
getLocalStorageItem<T = unknown>(key: string | null | undefined, options?: GetLocalStorageItemOptions<T> | null): T | undefined
```

Its options, `GetLocalStorageItemOptions`:

| Option         | Type                                        | Description                                                                     |
| -------------- | ------------------------------------------- | ------------------------------------------------------------------------------- |
| `defaultValue` | `T` (optional)                              | Returned when the item is missing, unparseable or fails `validate`.             |
| `validate`     | `(value: unknown) => value is T` (optional) | A type guard on the parsed JSON; without it the stored value is trusted as `T`. |

Example:

```ts
getLocalStorageItem("theme", { defaultValue: "light" }); // "dark" when stored, "light" when unset
```

### `getLocalStorageItemWithExpiry`

Gets an unexpired item from localStorage, or `defaultValue` when it is missing, expired or fails `validate`, outside a browser and for a `null` key. Expired entries, and any not written by `setLocalStorageItemWithExpiry`, are removed on access. Without `validate` the stored JSON is trusted as `T`, so a `Date` comes back as a string. Never store tokens or personal data here.

```ts
getLocalStorageItemWithExpiry<T = unknown>(key: string | null | undefined, options: GetLocalStorageItemWithExpiryOptions<T> & { defaultValue: T }): T
getLocalStorageItemWithExpiry<T = unknown>(key: string | null | undefined, options?: GetLocalStorageItemWithExpiryOptions<T> | null): T | undefined
```

Its options, `GetLocalStorageItemWithExpiryOptions`:

| Option         | Type                                        | Description                                                                     |
| -------------- | ------------------------------------------- | ------------------------------------------------------------------------------- |
| `defaultValue` | `T` (optional)                              | Returned when the item is missing, expired or fails `validate`.                 |
| `validate`     | `(value: unknown) => value is T` (optional) | A type guard on the parsed JSON; without it the stored value is trusted as `T`. |

Example:

```ts
getLocalStorageItemWithExpiry("dismissed-banner", { defaultValue: false }); // true until it expires, then false
```

### `getLocalStorageKeys`

Gets every key in localStorage, including ones named like a Storage member (`length`), or `[]` outside a browser and where the browser blocks storage.

```ts
getLocalStorageKeys(): string[]
```

Example:

```ts
getLocalStorageKeys(); // ["theme", "dismissed-banner"]
```

### `getLocalStorageSize`

Estimates the bytes localStorage holds, counting two per UTF-16 character of every key and value (empty values included); `0` outside a browser and where the browser blocks storage.

```ts
getLocalStorageSize(): number
```

Example:

```ts
getLocalStorageSize(); // 22 when it holds only setLocalStorageItem("theme", "dark")
```

### `getSessionStorageItem`

Gets a JSON item from sessionStorage, or `defaultValue` when it is missing, unparseable or fails `validate`, outside a browser and for a `null` key. Without `validate` the stored JSON is trusted as `T`, so a `Date` comes back as a string; a stored `null` is returned as `null`.

```ts
getSessionStorageItem<T = unknown>(key: string | null | undefined, options: GetSessionStorageItemOptions<T> & { defaultValue: T }): T
getSessionStorageItem<T = unknown>(key: string | null | undefined, options?: GetSessionStorageItemOptions<T> | null): T | undefined
```

Its options, `GetSessionStorageItemOptions`:

| Option         | Type                                        | Description                                                                     |
| -------------- | ------------------------------------------- | ------------------------------------------------------------------------------- |
| `defaultValue` | `T` (optional)                              | Returned when the item is missing, unparseable or fails `validate`.             |
| `validate`     | `(value: unknown) => value is T` (optional) | A type guard on the parsed JSON; without it the stored value is trusted as `T`. |

Example:

```ts
getSessionStorageItem("checkout-step", { defaultValue: 1 }); // 2 when stored, 1 when unset
```

### `getSessionStorageItemWithExpiry`

Gets an unexpired item from sessionStorage, or `defaultValue` when it is missing, expired or fails `validate`, outside a browser and for a `null` key. Expired entries, and any not written by `setSessionStorageItemWithExpiry`, are removed on access. Without `validate` the stored JSON is trusted as `T`, so a `Date` comes back as a string. Never store tokens or personal data here.

```ts
getSessionStorageItemWithExpiry<T = unknown>(key: string | null | undefined, options: GetSessionStorageItemWithExpiryOptions<T> & { defaultValue: T }): T
getSessionStorageItemWithExpiry<T = unknown>(key: string | null | undefined, options?: GetSessionStorageItemWithExpiryOptions<T> | null): T | undefined
```

Its options, `GetSessionStorageItemWithExpiryOptions`:

| Option         | Type                                        | Description                                                                     |
| -------------- | ------------------------------------------- | ------------------------------------------------------------------------------- |
| `defaultValue` | `T` (optional)                              | Returned when the item is missing, expired or fails `validate`.                 |
| `validate`     | `(value: unknown) => value is T` (optional) | A type guard on the parsed JSON; without it the stored value is trusted as `T`. |

Example:

```ts
getSessionStorageItemWithExpiry("draft-title", { defaultValue: "" }); // "Weekly update" until it expires, then ""
```

### `getSessionStorageKeys`

Gets every key in sessionStorage, including ones named like a Storage member (`length`), or `[]` outside a browser and where the browser blocks storage.

```ts
getSessionStorageKeys(): string[]
```

Example:

```ts
getSessionStorageKeys(); // ["checkout-step"]
```

### `getSessionStorageSize`

Estimates the bytes sessionStorage holds, counting two per UTF-16 character of every key and value (empty values included); `0` outside a browser and where the browser blocks storage.

```ts
getSessionStorageSize(): number
```

Example:

```ts
getSessionStorageSize(); // 28 when it holds only setSessionStorageItem("checkout-step", 2)
```

### `hasLocalStorageItem`

Checks whether a key exists in localStorage; `false` for a `null` key, outside a browser and where the browser blocks storage.

```ts
hasLocalStorageItem(key: string | null | undefined): boolean
```

Example:

```ts
hasLocalStorageItem("dismissed-banner"); // true once it has been set
```

### `hasSessionStorageItem`

Checks whether a key exists in sessionStorage; `false` for a `null` key, outside a browser and where the browser blocks storage.

```ts
hasSessionStorageItem(key: string | null | undefined): boolean
```

Example:

```ts
hasSessionStorageItem("checkout-step"); // true once it has been set
```

### `isLocalStorageAvailable`

Checks whether localStorage is available in the current environment; `false` outside a browser and where the browser blocks it. A store that is full but readable counts as available, and the probe never touches an existing key.

```ts
isLocalStorageAvailable(): boolean
```

Example:

```ts
isLocalStorageAvailable(); // false during server rendering
```

### `isSessionStorageAvailable`

Checks whether sessionStorage is available in the current environment; `false` outside a browser and where the browser blocks it. A store that is full but readable counts as available, and the probe never touches an existing key.

```ts
isSessionStorageAvailable(): boolean
```

Example:

```ts
isSessionStorageAvailable(); // false during server rendering
```

### `removeLocalStorageItem`

Removes an item from localStorage. Does nothing for a `null` key, outside a browser or where the browser blocks storage.

```ts
removeLocalStorageItem(key: string | null | undefined): void
```

Example:

```ts
removeLocalStorageItem("dismissed-banner"); // hasLocalStorageItem("dismissed-banner") is now false
```

### `removeSessionStorageItem`

Removes an item from sessionStorage. Does nothing for a `null` key, outside a browser or where the browser blocks storage.

```ts
removeSessionStorageItem(key: string | null | undefined): void
```

Example:

```ts
removeSessionStorageItem("checkout-step"); // hasSessionStorageItem("checkout-step") is now false
```

### `setLocalStorageItem`

Sets an item in localStorage as JSON, returning `true` when written. Returns `false` outside a browser, for a `null` key, when storage is full or blocked, or for a value JSON can't serialize; `undefined` removes the key. Never store tokens or personal data: any script on the page can read it.

```ts
setLocalStorageItem<T>(key: string | null | undefined, value: T): boolean
```

Example:

```ts
setLocalStorageItem("theme", "dark"); // true
```

### `setLocalStorageItemWithExpiry`

Sets an item in localStorage that expires `expiryMillis` from now, returning `true` when written. Returns `false` and writes nothing outside a browser, for a `null` key, when storage is full or blocked, or when `expiryMillis` is missing, negative or not finite; `undefined` removes the key. Use `setLocalStorageItem` for no expiry, and never store tokens or personal data: any script can read it.

```ts
setLocalStorageItemWithExpiry<T>(key: string | null | undefined, value: T, options: SetLocalStorageItemWithExpiryOptions | null | undefined): boolean
```

Its options, `SetLocalStorageItemWithExpiryOptions`:

| Option         | Type     | Description                                                            |
| -------------- | -------- | ---------------------------------------------------------------------- |
| `expiryMillis` | `number` | Time to live from now; missing, negative or non-finite writes nothing. |

Example:

```ts
setLocalStorageItemWithExpiry("dismissed-banner", true, { expiryMillis: 86_400_000 }); // true; hidden for a day
```

### `setSessionStorageItem`

Sets an item in sessionStorage as JSON, returning `true` when written. Returns `false` outside a browser, for a `null` key, when storage is full or blocked, or for a value JSON can't serialize; `undefined` removes the key. Never store tokens or personal data: any script on the page can read it.

```ts
setSessionStorageItem<T>(key: string | null | undefined, value: T): boolean
```

Example:

```ts
setSessionStorageItem("checkout-step", 2); // true
```

### `setSessionStorageItemWithExpiry`

Sets an item in sessionStorage that expires `expiryMillis` from now, returning `true` when written. Returns `false` and writes nothing outside a browser, for a `null` key, when storage is full or blocked, or when `expiryMillis` is missing, negative or not finite; `undefined` removes the key. Use `setSessionStorageItem` for no expiry, and never store tokens or personal data: any script can read it.

```ts
setSessionStorageItemWithExpiry<T>(key: string | null | undefined, value: T, options: SetSessionStorageItemWithExpiryOptions | null | undefined): boolean
```

Its options, `SetSessionStorageItemWithExpiryOptions`:

| Option         | Type     | Description                                                            |
| -------------- | -------- | ---------------------------------------------------------------------- |
| `expiryMillis` | `number` | Time to live from now; missing, negative or non-finite writes nothing. |

Example:

```ts
setSessionStorageItemWithExpiry("draft-title", "Weekly update", {
  expiryMillis: 1_800_000,
}); // true; kept for 30 minutes
```
