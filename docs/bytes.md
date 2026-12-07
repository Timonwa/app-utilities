# `bytes`

[← All modules](README.md)

Format and parse file sizes, convert between units, and turn storage use into a usage level. Import from `@timonwa/app-utilities`.

A typical use:

```ts
formatBytes(file.size); // "4.20 MB"
const limit = parseSizeToBytes("50 MB"); // 52428800
getUsageLevel(getStoragePercent(used, quota)); // "high" -> map to your own colours
```

## Functions

[`convertBytesToGigabytes`](#convertbytestogigabytes) · [`convertBytesToKilobytes`](#convertbytestokilobytes) · [`convertBytesToMegabytes`](#convertbytestomegabytes) · [`convertBytesToTerabytes`](#convertbytestoterabytes) · [`convertGigabytesToBytes`](#convertgigabytestobytes) · [`convertGigabytesToMegabytes`](#convertgigabytestomegabytes) · [`convertKilobytesToBytes`](#convertkilobytestobytes) · [`convertMegabytesToBytes`](#convertmegabytestobytes) · [`convertMegabytesToGigabytes`](#convertmegabytestogigabytes) · [`convertTerabytesToBytes`](#convertterabytestobytes) · [`formatBytes`](#formatbytes) · [`getStoragePercent`](#getstoragepercent) · [`getUsageLevel`](#getusagelevel) · [`parseSizeToBytes`](#parsesizetobytes)

### `convertBytesToGigabytes`

Converts bytes to gigabytes (base 1024), without rounding.

```ts
convertBytesToGigabytes(bytes: number): number
```

Example:

```ts
convertBytesToGigabytes(1073741824); // 1
```

### `convertBytesToKilobytes`

Converts bytes to kilobytes (base 1024), without rounding.

```ts
convertBytesToKilobytes(bytes: number): number
```

Example:

```ts
convertBytesToKilobytes(2048); // 2
```

### `convertBytesToMegabytes`

Converts bytes to megabytes (base 1024), without rounding.

```ts
convertBytesToMegabytes(bytes: number): number
```

Example:

```ts
convertBytesToMegabytes(1048576); // 1
```

### `convertBytesToTerabytes`

Converts bytes to terabytes (base 1024), without rounding.

```ts
convertBytesToTerabytes(bytes: number): number
```

Example:

```ts
convertBytesToTerabytes(1099511627776); // 1
```

### `convertGigabytesToBytes`

Converts gigabytes to bytes (base 1024), without rounding.

```ts
convertGigabytesToBytes(gigabytes: number): number
```

Example:

```ts
convertGigabytesToBytes(1); // 1073741824
```

### `convertGigabytesToMegabytes`

Converts gigabytes to megabytes (base 1024), without rounding.

```ts
convertGigabytesToMegabytes(gigabytes: number): number
```

Example:

```ts
convertGigabytesToMegabytes(1.5); // 1536
```

### `convertKilobytesToBytes`

Converts kilobytes to bytes (base 1024), without rounding.

```ts
convertKilobytesToBytes(kilobytes: number): number
```

Example:

```ts
convertKilobytesToBytes(2); // 2048
```

### `convertMegabytesToBytes`

Converts megabytes to bytes (base 1024), without rounding.

```ts
convertMegabytesToBytes(megabytes: number): number
```

Example:

```ts
convertMegabytesToBytes(1); // 1048576
```

### `convertMegabytesToGigabytes`

Converts megabytes to gigabytes (base 1024), without rounding.

```ts
convertMegabytesToGigabytes(megabytes: number): number
```

Example:

```ts
convertMegabytesToGigabytes(1536); // 1.5
```

### `convertTerabytesToBytes`

Converts terabytes to bytes (base 1024), without rounding.

```ts
convertTerabytesToBytes(terabytes: number): number
```

Example:

```ts
convertTerabytesToBytes(1); // 1099511627776
```

### `formatBytes`

Formats a size in binary units (1 KB = 1024 B), picking the largest unit the rounded value fits into, with 2 decimals by default — so 1023.999 KB is "1.00 MB". `locale` sets the decimal mark (default "en-US") and `unitLabels` renames units, such as `{ KB: "KiB" }`; labels default to B, KB, MB, GB, TB and PB. Returns `""` for a missing or non-finite size, zero for a negative one, and clamps `decimals` to 0–100.

```ts
formatBytes(bytes: number | null | undefined, decimals = 2, options?: FormatBytesOptions | null): string
```

Its options, `FormatBytesOptions`:

| Option       | Type                                                   | Description                                                                             |
| ------------ | ------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| `locale`     | `string` (optional)                                    | Sets the decimal mark. Defaults to "en-US"; an invalid one falls back to the runtime's. |
| `unitLabels` | `Partial<Record<ByteUnit, string>> \| null` (optional) | Renames units, such as `{ KB: "KiB" }`; the rest keep B, KB, MB, GB, TB and PB.         |

Examples:

```ts
formatBytes(1572864); // "1.50 MB"
formatBytes(1572864, 0); // "2 MB"
```

### `getStoragePercent`

How much of a quota is used, as a percentage rounded half away from zero to whole percent by default — so 999 of 1000 is 100; pass `decimals: 1` for 99.9. A limit of zero or less, or a non-finite input, reads as 0% rather than dividing by it, because "no quota" is not "completely full". Over quota goes past 100.

```ts
getStoragePercent(used: number | null | undefined, limit: number | null | undefined, options?: GetStoragePercentOptions | null): number
```

Its options, `GetStoragePercentOptions`:

| Option     | Type                | Description                                                                      |
| ---------- | ------------------- | -------------------------------------------------------------------------------- |
| `decimals` | `number` (optional) | Decimal places, clamped to 0–100 and rounded half away from zero. Defaults to 0. |

Example:

```ts
getStoragePercent(512, 1024); // 50
```

### `getUsageLevel`

Buckets a usage percentage into a band, so the caller maps the band to its own colours. Thresholds are inclusive and default to 50/70/90, each on its own, so `{ critical: 80 }` keeps the other two. `NaN`, `null` and `undefined` read as no usage (`"low"`), like `getStoragePercent`'s 0%; Infinity is `"critical"`.

```ts
getUsageLevel(percent: number | null | undefined, options?: GetUsageLevelOptions | null): UsageLevel
```

Its options, `GetUsageLevelOptions`:

| Option     | Type                | Description                                                                |
| ---------- | ------------------- | -------------------------------------------------------------------------- |
| `medium`   | `number` (optional) | Percentage, inclusive, from which the level is "medium". Defaults to 50.   |
| `high`     | `number` (optional) | Percentage, inclusive, from which the level is "high". Defaults to 70.     |
| `critical` | `number` (optional) | Percentage, inclusive, from which the level is "critical". Defaults to 90. |

Example:

```ts
getUsageLevel(95); // "critical"
```

### `parseSizeToBytes`

Parses a human-written size into bytes, in binary units: KB and KiB are both 1024 bytes, MB and MiB 1024², up to PB. Units are case-insensitive. Returns `null` rather than a guess when the string isn't a size or the result passes `Number.MAX_SAFE_INTEGER`, so a caller can tell "0 bytes" from "unparseable".

```ts
parseSizeToBytes(size: string | null | undefined): number | null
```

Examples:

```ts
parseSizeToBytes("1.5 MB"); // 1572864
parseSizeToBytes("500kb"); // 512000
parseSizeToBytes("about 2 gigs"); // null
```

## Types

### `ByteUnit`

```ts
type ByteUnit = (typeof BYTE_UNITS)[number];
```

### `UsageLevel`

How full something is, as a band rather than a colour, which the app maps to its own design tokens.

```ts
type UsageLevel = "low" | "medium" | "high" | "critical";
```
