# `error`

[← All modules](README.md)

Turn an unknown error of any shape into a message, error code, status code or retry delay you can show or act on. Import from `@timonwa/app-utilities`.

A typical use:

```ts
catch (error) {
  toast.error(formatError(error, { messageForCode: (c) => AUTH_MESSAGES[c] }));
  if (hasErrorStatusCode(error, 429)) await waitForMillis((getErrorRetryAfterSeconds(error) ?? 1) * 1000);
  if (hasErrorCode(error, "auth/user-disabled")) await signOut();
}
```

## Functions

[`formatAuthError`](#formatautherror) · [`formatError`](#formaterror) · [`getErrorCode`](#geterrorcode) · [`getErrorMessage`](#geterrormessage) · [`getErrorRetryAfterSeconds`](#geterrorretryafterseconds) · [`getErrorStatusCode`](#geterrorstatuscode) · [`hasErrorCode`](#haserrorcode) · [`hasErrorStatusCode`](#haserrorstatuscode) · [`isError`](#iserror) · [`isFetchNetworkError`](#isfetchnetworkerror) · [`isHttpError`](#ishttperror) · [`isMaintenanceError`](#ismaintenanceerror)

### `formatAuthError`

Like `formatError`, but unwraps `response.data.error` first: auth providers wrap the real error there, and the envelope's "Request failed with status 400" is never the one to show. A string error (`"invalid_grant"`) or a REST error's `message` (`"INVALID_PASSWORD"`) goes through `messageForCode`; empty messages give `fallback` ("Something went wrong. Try again."), and it never throws.

```ts
formatAuthError(error: unknown, options: FormatErrorOptions = {}): string
```

Example:

```ts
formatAuthError(
  { response: { status: 400, data: { error: "invalid_grant" } } },
  {
    messageForCode: (code) =>
      code === "invalid_grant" ? "Your session expired" : undefined,
  },
); // "Your session expired"
```

### `formatError`

One displayable string from an error of any shape: HTTP-like (`response.data.message`), Firebase-shaped, an `Error` or a bare string. `messageForCode` resolves a Firebase error's code (your `auth/*` catalogue, say). An empty or missing message gives `fallback` ("Something went wrong. Try again." when that is empty too), and it never throws.

```ts
formatError(error: unknown, options: FormatErrorOptions = {}): string
```

Its options, `FormatErrorOptions`:

| Option           | Type                              | Description                                                                                                                                                    |
| ---------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fallback`       | `string` (optional)               | Defaults to "Something went wrong. Try again.", which a blank value also gives.                                                                                |
| `messageForCode` | `ErrorMessageResolver` (optional) | Maps a Firebase error's `code` to text, and in `formatAuthError` a string or REST error code too; a blank or `undefined` result keeps the error's own message. |

Example:

```ts
formatError(
  { name: "FirebaseError", code: "auth/wrong-password", message: "Firebase: Error" },
  {
    messageForCode: (code) =>
      code === "auth/wrong-password" ? "Incorrect password" : undefined,
  },
); // "Incorrect password"
```

### `getErrorCode`

Reads the `code` an error carries: a string such as Firebase's `"auth/user-not-found"`, Node's `"ENOENT"` or axios's `"ERR_NETWORK"`, or a whole number such as gRPC's 6. `undefined` for a blank or missing code, and it never throws. Only the error's own code counts; for a wrapped error, such as Node's "fetch failed", pass `error.cause`.

```ts
getErrorCode(error: unknown): string | number | undefined
```

Example:

```ts
getErrorCode({ code: "auth/user-not-found" }); // "auth/user-not-found"
```

### `getErrorMessage`

A displayable message from an unknown error, drilling into `response.data.{message,error,errors}` when present. Only non-empty string messages count, and an `errors` array of strings or `{ message }` objects is joined with `separator` ("; ", since commas occur inside messages). Anything else gives `fallback` ("Something went wrong. Try again." when empty); it never throws.

```ts
getErrorMessage(error: unknown, options: GetErrorMessageOptions = {}): string
```

Its options, `GetErrorMessageOptions`:

| Option      | Type                | Description                                                                     |
| ----------- | ------------------- | ------------------------------------------------------------------------------- |
| `fallback`  | `string` (optional) | Defaults to "Something went wrong. Try again.", which a blank value also gives. |
| `separator` | `string` (optional) | Joins the messages of a `response.data.errors` array; defaults to `"; "`.       |

Example:

```ts
getErrorMessage({ status: 404, response: { data: { message: "Event not found" } } }); // "Event not found"
```

### `getErrorRetryAfterSeconds`

The Retry-After delay of a 429 response in whole seconds, from the header (seconds or an HTTP date; a fetch `Headers` or a plain object in any casing), then a structured `response.data.error.details.retryAfter`. Never negative; `undefined` for anything else, so callers gate on it directly.

```ts
getErrorRetryAfterSeconds(error: unknown): number | undefined
```

Example:

```ts
getErrorRetryAfterSeconds({
  response: { status: 429, headers: { "retry-after": "30" } },
}); // 30
```

### `getErrorStatusCode`

Reads the HTTP status from an error, preferring `response.status` over `status`; `undefined` for anything else. Only a whole number from 100 to 599 counts, so `"404"` and `NaN` don't, and a throwing getter or revoked proxy gives `undefined` rather than an exception.

```ts
getErrorStatusCode(error: unknown): number | undefined
```

Example:

```ts
getErrorStatusCode({ status: 400, response: { status: 404 } }); // 404
```

### `hasErrorCode`

Checks whether an error carries a specific `code`, read as `getErrorCode` does; never throws. The match is exact, so `6` and `"6"` are different codes.

```ts
hasErrorCode(error: unknown, code: string | number): boolean
```

Example:

```ts
hasErrorCode({ code: "ENOENT" }, "ENOENT"); // true
```

### `hasErrorStatusCode`

Checks whether an error carries a specific HTTP status, read as `getErrorStatusCode` does; never throws.

```ts
hasErrorStatusCode(error: unknown, statusCode: number): boolean
```

Example:

```ts
hasErrorStatusCode({ response: { status: 429 } }, 429); // true
```

### `isError`

Narrows an unknown value to `Error` via `instanceof`; `false` rather than an exception for a revoked proxy.

```ts
isError(value: unknown): value is Error
```

Example:

```ts
isError(new TypeError("oops")); // true
```

### `isFetchNetworkError`

Whether an error is `fetch` failing to get any response — offline, DNS failure, connection refused or dropped — across Chrome, Firefox, Safari, Node, Deno, Bun and Cloudflare Workers, which each word it differently. HTTP error statuses, aborts and timeouts don't count; a CORS rejection does, since browsers report it the same way. Never throws.

```ts
isFetchNetworkError(error: unknown): boolean
```

Example:

```ts
isFetchNetworkError(new TypeError("Failed to fetch")); // true
```

### `isHttpError`

Narrows an unknown value to an HTTP-shaped error: an `isAxiosError` flag, or an HTTP status (a whole number from 100 to 599) in `status` or `response.status`. Never throws, even on a throwing getter or a revoked proxy.

```ts
isHttpError(error: unknown): error is HttpErrorLike
```

Example:

```ts
isHttpError({ response: { status: 404 } }); // true
```

### `isMaintenanceError`

Whether an error means the platform is deliberately down, so an error boundary can show the maintenance page: its `code` equals `code` ("PLATFORM_MAINTENANCE"), or its message contains `messageIncludes` ("scheduled maintenance", any case) where a framework keeps messages. An empty `code` or `messageIncludes` turns that check off, and it never throws.

```ts
isMaintenanceError(error: unknown, options: IsMaintenanceErrorOptions = {}): boolean
```

Its options, `IsMaintenanceErrorOptions`:

| Option            | Type                | Description                                                                     |
| ----------------- | ------------------- | ------------------------------------------------------------------------------- |
| `code`            | `string` (optional) | Defaults to `"PLATFORM_MAINTENANCE"`; `""` turns the code check off.            |
| `messageIncludes` | `string` (optional) | Matched in any case; defaults to `"scheduled maintenance"`; blank turns it off. |

Example:

```ts
isMaintenanceError({ code: "PLATFORM_MAINTENANCE" }); // true
```

## Types

### `ErrorMessageResolver`

Maps an error code to a user-facing message, or `undefined` when it has none. Which codes mean what is product knowledge (a Firebase `auth/*` map, an API catalogue), so the app passes it in.

```ts
type ErrorMessageResolver = (code: string) => string | undefined;
```

### `HttpErrorLike`

The structural shape of an HTTP error from any client — axios, ky, a fetch wrapper, a typed server error. Duck-typed on purpose: depending on one client library would make every consumer install it.

| Property       | Type                                                                                                                                                                                                                                                                             | Description                                                                       |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `message`      | `string` (optional)                                                                                                                                                                                                                                                              | The client's own text, such as axios's "Request failed with status code 404".     |
| `status`       | `number` (optional)                                                                                                                                                                                                                                                              | An HTTP status set on the error itself; `response.status` wins when both are set. |
| `code`         | `string` (optional)                                                                                                                                                                                                                                                              | The client's error code, such as axios's `"ERR_BAD_REQUEST"`.                     |
| `response`     | `{ /** The HTTP status, preferred over the error's own `status`. */ status?: number; /** A fetch `Headers`or plain object;`Retry-After`is read in any casing. */ headers?: unknown; /** The parsed body, read for`message`, `error`and`errors`. */ data?: unknown; }` (optional) | The server's reply; absent when none arrived.                                     |
| `isAxiosError` | `boolean` (optional)                                                                                                                                                                                                                                                             | Set by axios; `true` marks an HTTP error even without a status.                   |
