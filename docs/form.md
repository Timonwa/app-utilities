# `form`

[← All modules](README.md)

Read `FormData` values and the first message in a nested form-errors tree. Import from `@timonwa/app-utilities`.

A typical use:

```ts
const message = findFirstErrorMessage(form.formState.errors); // works at any depth
const email = getFormDataString(formData, "email"); // undefined when blank or a file
```

## Functions

[`findFirstErrorMessage`](#findfirsterrormessage) · [`getFormDataFile`](#getformdatafile) · [`getFormDataString`](#getformdatastring)

### `findFirstErrorMessage`

Walks a nested form-errors tree and returns the first non-empty leaf `message` string. react-hook-form nests errors for object schemas (`venue.name`, `socialLinks.x`), so the naive `Object.values(errors)[0]?.message` misses anything one level deep. Below the root it enters only arrays and plain objects, skips each error's `ref` element and survives cycles, so it works on any `{ message: string }`-leafed tree, not just RHF's.

```ts
findFirstErrorMessage(tree: unknown): string | undefined
```

Example:

```ts
findFirstErrorMessage({ venue: { name: { message: "Venue name is required" } } }); // "Venue name is required"
```

### `getFormDataFile`

A file field from submitted `FormData`, or `undefined` when none was chosen. Browsers submit an untouched file input as an empty `File` with no name, which this reads as absent; a real zero-byte file keeps its name and is returned. A text value under the name is not a file and returns `undefined`.

```ts
getFormDataFile(formData: FormData | null | undefined, name: string): File | undefined
```

Example:

```ts
getFormDataFile(new FormData(), "avatar"); // undefined
```

### `getFormDataString`

A text field from submitted `FormData`, trimmed, or `undefined` when it is missing, blank or a file — browsers send `""` for every untouched input. Pass `trim: false` to keep surrounding whitespace. A repeated field gives its first value.

```ts
getFormDataString(formData: FormData | null | undefined, name: string, options: GetFormDataStringOptions = {}): string | undefined
```

Its options, `GetFormDataStringOptions`:

| Option | Type                 | Description                                                                 |
| ------ | -------------------- | --------------------------------------------------------------------------- |
| `trim` | `boolean` (optional) | Defaults to `true`; with `false`, whitespace is kept and `" "` is returned. |

Example:

```ts
getFormDataString(new FormData(), "email"); // undefined
```
