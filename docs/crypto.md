# `crypto`

[← All modules](README.md)

Hash text, sign and verify HMAC signatures, and compare secrets in constant time, through Web Crypto in Node, browsers and edge runtimes. Import from `@timonwa/app-utilities`.

A typical use:

```ts
if (!isTimingSafeEqual(providedToken, expectedToken)) return notFound(); // no timing leak
const checksum = await hashTextToSha256Hex(payload); // node, browser, and edge
```

## Functions

[`createHmacSignature`](#createhmacsignature) · [`hashTextToSha256Hex`](#hashtexttosha256hex) · [`isTimingSafeEqual`](#istimingsafeequal) · [`verifyHmacSignature`](#verifyhmacsignature)

### `createHmacSignature`

An HMAC signature of a message for signed links and tokens — SHA-256 as hex unless `algorithm` and `encoding` say otherwise. A string secret is read as UTF-8; pass bytes for a decoded key. Web Crypto, so it runs on any runtime and is async. Throws a TypeError for an empty or missing secret. Outgoing webhooks follow Standard Webhooks instead.

```ts
createHmacSignature(message: string | Uint8Array | null | undefined, options: CreateHmacSignatureOptions): Promise<string>
```

Its options, `CreateHmacSignatureOptions`:

| Option      | Type                              | Description                                                                       |
| ----------- | --------------------------------- | --------------------------------------------------------------------------------- |
| `secret`    | `HmacSecret \| null \| undefined` | A string is read as UTF-8; pass bytes for a decoded key. Empty or missing throws. |
| `algorithm` | `HmacAlgorithm` (optional)        | Defaults to "SHA-256".                                                            |
| `encoding`  | `SignatureEncoding` (optional)    | Defaults to "hex", in lowercase.                                                  |

Example:

```ts
await createHmacSignature("user-42", { secret: "s3cret" }); // "1136c48073bd2ba64f2a18895ff27ecfa11e24ccd2d86972ace148983668a992"
```

### `hashTextToSha256Hex`

SHA-256 of a UTF-8 string as lowercase hex. Web Crypto, so it runs anywhere (Node, browser, edge) and is async because `subtle.digest` is. `null` and `undefined` hash as `""`, never as the text "null".

```ts
hashTextToSha256Hex(text: string | null | undefined): Promise<string>
```

Example:

```ts
await hashTextToSha256Hex("hello"); // "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824"
```

### `isTimingSafeEqual`

Constant-time string comparison for secrets — tokens, signatures, codes. It XOR-folds every byte, length included, so the time taken never depends on where two values differ, and needs no crypto API, so it runs anywhere. Fails closed on empty or missing values.

```ts
isTimingSafeEqual(a: string | null | undefined, b: string | null | undefined): boolean
```

Example:

```ts
isTimingSafeEqual("tok_9f2c", "tok_9f2c"); // true
```

### `verifyHmacSignature`

Whether `signature` is the HMAC of a message, compared in constant time — SHA-256 and case-insensitive hex unless told otherwise. Strip any scheme prefix ("sha256=") first, and for webhooks pass the raw body exactly as received. Never throws: an empty secret or signature, or any crypto failure, is `false`.

```ts
verifyHmacSignature(message: string | Uint8Array | null | undefined, options: VerifyHmacSignatureOptions): Promise<boolean>
```

Its options, `VerifyHmacSignatureOptions`:

| Option      | Type                              | Description                                                                  |
| ----------- | --------------------------------- | ---------------------------------------------------------------------------- |
| `signature` | `string \| null \| undefined`     | No scheme prefix such as "sha256="; hex is case-insensitive. Empty is false. |
| `secret`    | `HmacSecret \| null \| undefined` | A string is read as UTF-8; pass bytes for a decoded key. Empty is false.     |
| `algorithm` | `HmacAlgorithm` (optional)        | Defaults to "SHA-256".                                                       |
| `encoding`  | `SignatureEncoding` (optional)    | How `signature` is written. Defaults to "hex".                               |

Example:

```ts
await verifyHmacSignature("user-42", {
  signature: "1136c48073bd2ba64f2a18895ff27ecfa11e24ccd2d86972ace148983668a992",
  secret: "s3cret",
}); // true
```

## Types

### `HmacAlgorithm`

The hash functions the HMAC helpers accept, as Web Crypto names them.

```ts
type HmacAlgorithm = "SHA-1" | "SHA-256" | "SHA-384" | "SHA-512";
```

### `HmacSecret`

An HMAC key: a string, read as UTF-8, or the decoded key bytes.

```ts
type HmacSecret = string | Uint8Array;
```

### `SignatureEncoding`

How an HMAC signature is written out: lowercase hex, base64, or unpadded base64url.

```ts
type SignatureEncoding = "hex" | "base64" | "base64url";
```
