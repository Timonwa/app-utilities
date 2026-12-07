# `firestore`

[← All modules](README.md)

Read Firestore timestamps in any wire or SDK shape and format them, without importing the Firebase SDK. Import from `@timonwa/app-utilities`.

A typical use:

```ts
const date = parseFirestoreTimestampToDate(doc.createdAt); // any wire/SDK shape, or null
events.sort((a, b) => getFirestoreTimestampSortMillis(a.startsAt) - getFirestoreTimestampSortMillis(b.startsAt));
<input type="datetime-local" value={formatFirestoreTimestampToDateTimeLocal(event.startsAt, { timeZone: "Africa/Lagos" })} />
```

## Functions

[`compareFirestoreTimestamps`](#comparefirestoretimestamps) · [`convertFirestoreTimestampToDate`](#convertfirestoretimestamptodate) · [`convertFirestoreTimestampToIsoString`](#convertfirestoretimestamptoisostring) · [`convertFirestoreTimestampToMillis`](#convertfirestoretimestamptomillis) · [`createSerializedFirestoreTimestampFromDate`](#createserializedfirestoretimestampfromdate) · [`createSerializedFirestoreTimestampFromMillis`](#createserializedfirestoretimestampfrommillis) · [`createSerializedFirestoreTimestampNow`](#createserializedfirestoretimestampnow) · [`formatFirestoreTimestampToDateTimeLocal`](#formatfirestoretimestamptodatetimelocal) · [`formatFirestoreTimestampToIsoDate`](#formatfirestoretimestamptoisodate) · [`formatFirestoreTimestampToOrdinalDate`](#formatfirestoretimestamptoordinaldate) · [`formatFirestoreTimestampToReadableDate`](#formatfirestoretimestamptoreadabledate) · [`formatFirestoreTimestampToReadableDateTime`](#formatfirestoretimestamptoreadabledatetime) · [`formatFirestoreTimestampToRelative`](#formatfirestoretimestamptorelative) · [`formatFirestoreTimestampToRelativeShort`](#formatfirestoretimestamptorelativeshort) · [`formatFirestoreTimestampToShortDate`](#formatfirestoretimestamptoshortdate) · [`formatFirestoreTimestampToTime`](#formatfirestoretimestamptotime) · [`getFirestoreTimestampSortMillis`](#getfirestoretimestampsortmillis) · [`isFirestoreTimestamp`](#isfirestoretimestamp) · [`isFirestoreTimestampInFuture`](#isfirestoretimestampinfuture) · [`isFirestoreTimestampInPast`](#isfirestoretimestampinpast) · [`isFirestoreTimestampToday`](#isfirestoretimestamptoday) · [`isSerializedFirestoreTimestamp`](#isserializedfirestoretimestamp) · [`isValidFirestoreTimestampInput`](#isvalidfirestoretimestampinput) · [`parseFirestoreTimestampToDate`](#parsefirestoretimestamptodate)

### `compareFirestoreTimestamps`

Comparator for sorting any timestamp shapes — -1, 0 or 1, so `docs.sort((a, b) => compareFirestoreTimestamps(a.createdAt, b.createdAt))` ascends. A value that doesn't parse sorts last, like `compareDates`, and two of them compare equal.

```ts
compareFirestoreTimestamps(a: unknown, b: unknown): number
```

Example:

```ts
compareFirestoreTimestamps({ seconds: 1705276800 }, { _seconds: 1705363200 }); // -1
```

### `convertFirestoreTimestampToDate`

Converts a Timestamp (live or serialized) to a new Date — the typed counterpart of `parseFirestoreTimestampToDate`, for values already known to be timestamps. Nanoseconds are floored to the millisecond. Invalid Date for `null` or a value that isn't a valid timestamp (`NaN` seconds, say); for `unknown` input, parse instead.

```ts
convertFirestoreTimestampToDate(timestamp: FirestoreTimestampInput | null | undefined): Date
```

Example:

```ts
convertFirestoreTimestampToDate({ seconds: 1705276800, nanoseconds: 0 }).toISOString(); // "2024-01-15T00:00:00.000Z"
```

### `convertFirestoreTimestampToIsoString`

Converts a Timestamp (live or serialized) to a full ISO 8601 string in UTC, to the millisecond: finer nanoseconds are dropped. `""` for `null` or a value that isn't a valid timestamp, matching `convertDateToIsoString`.

```ts
convertFirestoreTimestampToIsoString(timestamp: FirestoreTimestampInput | null | undefined): string
```

Example:

```ts
convertFirestoreTimestampToIsoString({ seconds: 1705276800, nanoseconds: 0 }); // "2024-01-15T00:00:00.000Z"
```

### `convertFirestoreTimestampToMillis`

Converts a Timestamp (live or serialized) to unix milliseconds. Precision stops at the millisecond: nanoseconds are floored, so `{ seconds: 0, nanoseconds: 1_999_999 }` is `1`. `NaN` for `null` or a value that isn't a valid timestamp; for `unknown` input, parse first.

```ts
convertFirestoreTimestampToMillis(timestamp: FirestoreTimestampInput | null | undefined): number
```

Example:

```ts
convertFirestoreTimestampToMillis({ seconds: 1705276800, nanoseconds: 0 }); // 1705276800000
```

### `createSerializedFirestoreTimestampFromDate`

The `{ seconds, nanoseconds }` wire shape for a Date — for fixtures and JSON payloads without the SDK. `null` for `null`, an Invalid Date or anything that isn't a Date.

```ts
createSerializedFirestoreTimestampFromDate(date: Date | null | undefined): { seconds: number; nanoseconds: number } | null
```

Example:

```ts
createSerializedFirestoreTimestampFromDate(new Date(1705276800000)); // { seconds: 1705276800, nanoseconds: 0 }
```

### `createSerializedFirestoreTimestampFromMillis`

The `{ seconds, nanoseconds }` wire shape for a unix-milliseconds moment — for fixtures and JSON payloads without the SDK. A real `Timestamp` instance can only come from an SDK (client and admin have different classes), and Firestore writes accept a plain `Date` anyway. `null` for `null`, `NaN` and ±Infinity.

```ts
createSerializedFirestoreTimestampFromMillis(millis: number | null | undefined): { seconds: number; nanoseconds: number } | null
```

Example:

```ts
createSerializedFirestoreTimestampFromMillis(1705276800500); // { seconds: 1705276800, nanoseconds: 500000000 }
```

### `createSerializedFirestoreTimestampNow`

The `{ seconds, nanoseconds }` wire shape for the current moment.

```ts
createSerializedFirestoreTimestampNow(): { seconds: number; nanoseconds: number; }
```

Example:

```ts
createSerializedFirestoreTimestampNow(); // { seconds: 1796639400, nanoseconds: 0 }
```

### `formatFirestoreTimestampToDateTimeLocal`

Converts any Firestore timestamp representation (or Date, or unix millis) to the `YYYY-MM-DDTHH:mm` value an `<input type="datetime-local">` expects, on `timeZone`'s wall clock. Without `timeZone` it uses the runtime's zone, so a server and a browser can disagree; pass the zone when rendering on the server. `""` for anything unparseable or an unknown zone.

```ts
formatFirestoreTimestampToDateTimeLocal(value: unknown, options?: FormatFirestoreTimestampToDateTimeLocalOptions): string
```

Its options, `FormatFirestoreTimestampToDateTimeLocalOptions`:

| Option     | Type                | Description                                                                       |
| ---------- | ------------------- | --------------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's; unknown gives "". |

Example:

```ts
formatFirestoreTimestampToDateTimeLocal(
  { _seconds: 1789459200 },
  { timeZone: "Africa/Lagos" },
); // "2026-09-15T09:00"
```

### `formatFirestoreTimestampToIsoDate`

The calendar date of any timestamp shape as YYYY-MM-DD, in `timeZone` or else the runtime's zone — never the UTC date by accident, so pass the zone on a server. The `fallback` (`"—"`) is returned for anything that doesn't parse or an unknown zone.

```ts
formatFirestoreTimestampToIsoDate(value: unknown, options?: FormatFirestoreTimestampToIsoDateOptions): string
```

Its options, `FormatFirestoreTimestampToIsoDateOptions`:

| Option     | Type                | Description                                                                |
| ---------- | ------------------- | -------------------------------------------------------------------------- |
| `fallback` | `string` (optional) | Returned for input that doesn't parse or an unknown zone. Defaults to "—". |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's.            |

Example:

```ts
formatFirestoreTimestampToIsoDate(
  { _seconds: 1705276800 },
  { timeZone: "America/New_York" },
); // "2024-01-14"
```

### `formatFirestoreTimestampToOrdinalDate`

An ordinal date ("22nd Jun, 2023") from any timestamp shape, on `timeZone`'s calendar or else the runtime's, through `formatIsoToOrdinalDate`: no `locale` or an English one keeps the suffixes, any other gets Intl's day, short month and year ("22. Juni 2023" in de), and an invalid one the runtime's. The `fallback` (`"—"`) is returned for anything that doesn't parse or an unknown zone.

```ts
formatFirestoreTimestampToOrdinalDate(value: unknown, options?: FormatFirestoreTimestampToOrdinalDateOptions | null): string
```

Its options, `FormatFirestoreTimestampToOrdinalDateOptions`:

| Option     | Type                | Description                                                                                                                         |
| ---------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `locale`   | `string` (optional) | Unset or English gives "22nd Jun, 2023"; another gets Intl's day, short month and year. An invalid one falls back to the runtime's. |
| `fallback` | `string` (optional) | Returned for input that doesn't parse or an unknown zone. Defaults to "—".                                                          |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's.                                                                     |

Example:

```ts
formatFirestoreTimestampToOrdinalDate({ _seconds: 1705276800 }, { timeZone: "UTC" }); // "15th Jan, 2024"
```

### `formatFirestoreTimestampToReadableDate`

A localized long date ("January 15, 2024" in en-US) from any timestamp shape, on `timeZone`'s calendar or else the runtime's — pass the zone on a server. `locale` defaults to the runtime's, as does an invalid one. The `fallback` (`"—"`) is returned for anything that doesn't parse or an unknown zone.

```ts
formatFirestoreTimestampToReadableDate(value: unknown, options?: FormatFirestoreTimestampToReadableDateOptions): string
```

Its options, `FormatFirestoreTimestampToReadableDateOptions`:

| Option     | Type                | Description                                                                |
| ---------- | ------------------- | -------------------------------------------------------------------------- |
| `locale`   | `string` (optional) | Defaults to the runtime's; an invalid one falls back to it.                |
| `fallback` | `string` (optional) | Returned for input that doesn't parse or an unknown zone. Defaults to "—". |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's.            |

Example:

```ts
formatFirestoreTimestampToReadableDate(
  { _seconds: 1705276800 },
  { locale: "en-US", timeZone: "UTC" },
); // "January 15, 2024"
```

### `formatFirestoreTimestampToReadableDateTime`

A localized long date with the time ("January 15, 2024 at 3:30 PM" in en-US) from any timestamp shape, on `timeZone`'s clock or else the runtime's — pass the zone on a server. `locale` defaults to the runtime's, as does an invalid one. The `fallback` (`"—"`) is returned for anything that doesn't parse or an unknown zone.

```ts
formatFirestoreTimestampToReadableDateTime(value: unknown, options?: FormatFirestoreTimestampToReadableDateTimeOptions): string
```

Its options, `FormatFirestoreTimestampToReadableDateTimeOptions`:

| Option     | Type                | Description                                                                |
| ---------- | ------------------- | -------------------------------------------------------------------------- |
| `locale`   | `string` (optional) | Defaults to the runtime's; an invalid one falls back to it.                |
| `fallback` | `string` (optional) | Returned for input that doesn't parse or an unknown zone. Defaults to "—". |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's.            |

Example:

```ts
formatFirestoreTimestampToReadableDateTime(
  { _seconds: 1705276800 },
  { locale: "en-US", timeZone: "UTC" },
); // "January 15, 2024 at 12:00 AM"
```

### `formatFirestoreTimestampToRelative`

Localized relative time ("2 hours ago", "in 3 days") from any timestamp shape, through `formatDateToRelative`. `locale` defaults to the runtime's, which an invalid one falls back to; English where the runtime lacks Intl.RelativeTimeFormat (React Native's Hermes), so install a polyfill there. The `fallback` (`"—"`) is returned for anything that doesn't parse.

```ts
formatFirestoreTimestampToRelative(value: unknown, options?: FormatFirestoreTimestampToRelativeOptions | null): string
```

Its options, `FormatFirestoreTimestampToRelativeOptions`:

| Option     | Type                | Description                                                 |
| ---------- | ------------------- | ----------------------------------------------------------- |
| `locale`   | `string` (optional) | Defaults to the runtime's; an invalid one falls back to it. |
| `fallback` | `string` (optional) | Returned for input that doesn't parse. Defaults to "—".     |

Example:

```ts
formatFirestoreTimestampToRelative(
  { seconds: Math.floor(Date.now() / 1000) - 7200 },
  { locale: "en" },
); // "2 hours ago"
```

### `formatFirestoreTimestampToRelativeShort`

Compact relative time for tight UI ("5m ago", "in 3d", "now") from any timestamp shape, through `formatDateToRelativeShort`. `locale` defaults to `"en"`; an invalid one falls back to the runtime's, and the output is English where the runtime lacks Intl.RelativeTimeFormat (React Native's Hermes), so install a polyfill there. The `fallback` (`"—"`) is returned for anything that doesn't parse.

```ts
formatFirestoreTimestampToRelativeShort(value: unknown, options?: FormatFirestoreTimestampToRelativeShortOptions | null): string
```

Its options, `FormatFirestoreTimestampToRelativeShortOptions`:

| Option     | Type                | Description                                                   |
| ---------- | ------------------- | ------------------------------------------------------------- |
| `locale`   | `string` (optional) | Defaults to "en"; an invalid one falls back to the runtime's. |
| `fallback` | `string` (optional) | Returned for input that doesn't parse. Defaults to "—".       |

Example:

```ts
formatFirestoreTimestampToRelativeShort({ seconds: Math.floor(Date.now() / 1000) - 300 }); // "5m ago"
```

### `formatFirestoreTimestampToShortDate`

A localized numeric date ("1/15/24" in en-US) from any timestamp shape, on `timeZone`'s calendar or else the runtime's — pass the zone on a server. `locale` defaults to the runtime's, as does an invalid one. The `fallback` (`"—"`) is returned for anything that doesn't parse or an unknown zone.

```ts
formatFirestoreTimestampToShortDate(value: unknown, options?: FormatFirestoreTimestampToShortDateOptions): string
```

Its options, `FormatFirestoreTimestampToShortDateOptions`:

| Option     | Type                | Description                                                                |
| ---------- | ------------------- | -------------------------------------------------------------------------- |
| `locale`   | `string` (optional) | Defaults to the runtime's; an invalid one falls back to it.                |
| `fallback` | `string` (optional) | Returned for input that doesn't parse or an unknown zone. Defaults to "—". |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's.            |

Example:

```ts
formatFirestoreTimestampToShortDate(
  { _seconds: 1705276800 },
  { locale: "en-US", timeZone: "UTC" },
); // "1/15/24"
```

### `formatFirestoreTimestampToTime`

The HH:MM:SS time of any timestamp shape on `timeZone`'s 24-hour clock, or else the runtime's — pass the zone on a server. The `fallback` (`"—"`) is returned for anything that doesn't parse or an unknown zone.

```ts
formatFirestoreTimestampToTime(value: unknown, options?: FormatFirestoreTimestampToTimeOptions): string
```

Its options, `FormatFirestoreTimestampToTimeOptions`:

| Option     | Type                | Description                                                                |
| ---------- | ------------------- | -------------------------------------------------------------------------- |
| `fallback` | `string` (optional) | Returned for input that doesn't parse or an unknown zone. Defaults to "—". |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's.            |

Example:

```ts
formatFirestoreTimestampToTime({ _seconds: 1705332645 }, { timeZone: "UTC" }); // "15:30:45"
```

### `getFirestoreTimestampSortMillis`

Unix milliseconds from any timestamp shape `parseFirestoreTimestampToDate` reads, with `0` for anything else — a deliberate "very old" sentinel, so a `(a, b) => a - b` sort never sees `NaN`. It never calls the value's own methods, so a throwing `toMillis` can't break a sort. For the parse-or-null contract, parse instead.

```ts
getFirestoreTimestampSortMillis(value: unknown): number
```

Example:

```ts
getFirestoreTimestampSortMillis({ _seconds: 1705276800 }); // 1705276800000
```

### `isFirestoreTimestamp`

Whether a value is a live Firestore Timestamp: numeric `seconds` and `nanoseconds` plus `toDate` and `toMillis` methods. Duck-typed so Firebase isn't a dependency, and the admin and client SDKs' Timestamps are different classes anyway. A serialized `{ _seconds }` shape is wire data and fails; parse it with `parseFirestoreTimestampToDate`.

```ts
isFirestoreTimestamp(value: unknown): value is { seconds: number; nanoseconds: number; toDate: () => Date; toMillis: () => number; }
```

Example:

```ts
isFirestoreTimestamp({
  seconds: 0,
  nanoseconds: 0,
  toDate: () => new Date(0),
  toMillis: () => 0,
}); // true
```

### `isFirestoreTimestampInFuture`

Whether any timestamp shape is strictly in the future. `false` for anything that doesn't parse — a predicate never guesses.

```ts
isFirestoreTimestampInFuture(value: unknown): boolean
```

Example:

```ts
isFirestoreTimestampInFuture({ seconds: 1893456000 }); // true
```

### `isFirestoreTimestampInPast`

Whether any timestamp shape is strictly in the past. `false` for anything that doesn't parse — a predicate never guesses.

```ts
isFirestoreTimestampInPast(value: unknown): boolean
```

Example:

```ts
isFirestoreTimestampInPast({ seconds: 1705276800 }); // true
```

### `isFirestoreTimestampToday`

Whether any timestamp shape falls on today's calendar day in the runtime's local time zone, or in `timeZone` when given — pass the zone on a server. `false` for anything that doesn't parse or an unknown zone.

```ts
isFirestoreTimestampToday(value: unknown, options?: IsFirestoreTimestampTodayOptions): boolean
```

Its options, `IsFirestoreTimestampTodayOptions`:

| Option     | Type                | Description                                                                                               |
| ---------- | ------------------- | --------------------------------------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone whose calendar day counts as today. Defaults to the runtime's; an unknown one gives `false`. |

Example:

```ts
isFirestoreTimestampToday({ seconds: Math.floor(Date.now() / 1000) }); // true
```

### `isSerializedFirestoreTimestamp`

Whether a value is the serialized wire shape of a Firestore Timestamp: finite `seconds` (or `_seconds`), nanoseconds absent or a number from 0 to under 1e9, and no `toDate` method — a live Timestamp is `isFirestoreTimestamp`'s.

```ts
isSerializedFirestoreTimestamp(value: unknown): value is SerializedFirestoreTimestamp
```

Example:

```ts
isSerializedFirestoreTimestamp({ _seconds: 1705276800, _nanoseconds: 0 }); // true
```

### `isValidFirestoreTimestampInput`

Whether a value is anything `parseFirestoreTimestampToDate` can turn into a Date — a live Timestamp, a serialized shape, a Date, unix milliseconds or an ISO date-time with a Z or offset.

```ts
isValidFirestoreTimestampInput(value: unknown): boolean
```

Example:

```ts
isValidFirestoreTimestampInput({ seconds: 1705276800 }); // true
```

### `parseFirestoreTimestampToDate`

Parses any Firestore timestamp representation into a new Date: a Timestamp or `{ seconds, nanoseconds }`, the `{ _seconds, _nanoseconds }` REST shape, a valid Date (copied), unix milliseconds, or an ISO date-time with a Z or offset. `null` for anything else — a bare date or offset-free string, non-finite seconds, nanoseconds outside `[0, 1e9)`, a moment outside the Date range — so it never guesses.

```ts
parseFirestoreTimestampToDate(value: unknown): Date | null
```

Example:

```ts
parseFirestoreTimestampToDate({ _seconds: 1705276800, _nanoseconds: 0 })?.toISOString(); // "2024-01-15T00:00:00.000Z"
```

## Types

### `FirestoreTimestampInput`

A live Timestamp instance or its serialized wire shape — every input the exact converters accept.

```ts
type FirestoreTimestampInput =
  | SerializedFirestoreTimestamp
  | { seconds: number; nanoseconds: number; toDate: () => Date; toMillis: () => number };
```

### `SerializedFirestoreTimestamp`

The JSON wire shape a Firestore Timestamp serializes to — REST responses and admin-SDK reads produce it with or without the underscore prefix.

```ts
type SerializedFirestoreTimestamp =
  { seconds: number; nanoseconds?: number } | { _seconds: number; _nanoseconds?: number };
```
