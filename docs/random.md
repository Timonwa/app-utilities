# `random`

[← All modules](README.md)

Generate cryptographically random codes, strings, UUIDs and transaction references. Import from `@timonwa/app-utilities`.

A typical use:

```ts
const code = generateReadableCode(); // "K3F7-9TXM", crypto-random, no ambiguous chars
const otp = generateNumericCode(6); // crypto-random too — users redeem these
```

## Functions

[`generateNumericCode`](#generatenumericcode) · [`generateRandomString`](#generaterandomstring) · [`generateReadableCode`](#generatereadablecode) · [`generateTransactionReference`](#generatetransactionreference) · [`generateUuid`](#generateuuid) · [`getRandomNumberBetween`](#getrandomnumberbetween) · [`sanitizeReadableCodeInput`](#sanitizereadablecodeinput)

### `generateNumericCode`

A random numeric code — an OTP, a verification code. Crypto-random, because a numeric code is almost always something a user redeems, and `Math.random` is guessable. A fractional length floors, and a negative or non-finite one gives `""`.

```ts
generateNumericCode(length: number): string
```

Example:

```ts
generateNumericCode(6); // "482913"
```

### `generateRandomString`

A random alphanumeric string, `length` (8) characters long. `Math.random`-based, so fine for keys, filenames and display ids but not secrets or codes a user redeems; use `generateReadableCode` (crypto-random) for those. A fractional length floors, and a negative or non-finite one gives `""`.

```ts
generateRandomString(length = 8): string
```

Example:

```ts
generateRandomString(8); // "aB3dE9fG"
```

### `generateReadableCode`

A crypto-random, human-readable code (uppercase letters and digits, no I, L, O, 0 or 1) for share codes and passcodes: `length` (8) characters in groups of `groupSize` (4) joined by `separator` ("-"). A `groupSize` of 0 or at least `length` skips grouping; a fractional length floors, and a negative or non-finite one gives `""`.

```ts
generateReadableCode(options: GenerateReadableCodeOptions = {}): string
```

Its options, `GenerateReadableCodeOptions`:

| Option      | Type                | Description                                                                       |
| ----------- | ------------------- | --------------------------------------------------------------------------------- |
| `length`    | `number` (optional) | Excludes separators; floored, and "" if negative or non-finite. Defaults to 8.    |
| `groupSize` | `number` (optional) | Characters per group. Defaults to 4; 0, or at least `length`, turns grouping off. |
| `separator` | `string` (optional) | Placed between groups. Defaults to "-".                                           |

Example:

```ts
generateReadableCode({ length: 6, groupSize: 3 }); // "K3F-9TX"
```

### `generateTransactionReference`

A reference combining the tail of an id with a random suffix — traceable to its owner at a glance, unique enough not to collide. A `null` id reads as `""`.

```ts
generateTransactionReference(uid: string | null | undefined): string
```

Example:

```ts
generateTransactionReference("user12345678"); // "12345678-aB3dE9fG"
```

### `generateUuid`

A UUID v4 via the runtime's global `crypto.randomUUID` — no library. That needs Node 19+ or a browser in a secure context (HTTPS or localhost); React Native's Hermes needs a polyfill. Throws an `Error` naming those requirements when `crypto.randomUUID` is missing.

```ts
generateUuid(): string
```

Example:

```ts
generateUuid(); // "550e8400-e29b-41d4-a716-446655440000"
```

### `getRandomNumberBetween`

A random integer between `min` and `max`, both inclusive, in either order. Fractional bounds round inwards (`1.5` to `3` gives 2 or 3); `NaN` when a bound is not finite or no integer lies between them. `Math.random`-based — for presentation, not security.

```ts
getRandomNumberBetween(min: number, max: number): number
```

Example:

```ts
getRandomNumberBetween(1, 6); // 4
```

### `sanitizeReadableCodeInput`

Cleans what a user types into a code shaped like `generateReadableCode` with the same options: uppercased, characters outside the readable alphabet dropped, capped at `length`, and the separator put back between groups but never after a partial one, so it can run on every keystroke. `null` reads as `""`.

```ts
sanitizeReadableCodeInput(raw: string | null | undefined, options: GenerateReadableCodeOptions = {}): string
```

Example:

```ts
sanitizeReadableCodeInput("k3f7 9t"); // "K3F7-9T"
```

## Constants

### `READABLE_CODE_REGEX`

Matches the default readable-code format `generateReadableCode` produces: two 4-char groups of uppercase letters + digits (ambiguous I, L, O, 0, 1 excluded), dash-separated.

J-K and M-N are spelled out so the class can't silently re-admit L via a J-N range.

```ts
const READABLE_CODE_REGEX: RegExp;
```
