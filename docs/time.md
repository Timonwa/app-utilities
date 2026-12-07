# `time`

[← All modules](README.md)

Format durations and clock times, convert between 12- and 24-hour time, and work with `datetime-local` values. Import from `@timonwa/app-utilities`.

A typical use:

```ts
formatMillisToShortDuration(runtime); // "2h 30m"
formatTimeComponentsTo12Hour({ hours: 14, minutes: 30 }); // "2:30 PM"
```

## Functions

[`addMinutesToTime`](#addminutestotime) · [`convertTimeTo24Hour`](#converttimeto24hour) · [`floorDateTimeLocalToHalfHour`](#floordatetimelocaltohalfhour) · [`floorDateTimeLocalToHour`](#floordatetimelocaltohour) · [`formatDateToTime`](#formatdatetotime) · [`formatMillisToClockDuration`](#formatmillistoclockduration) · [`formatMillisToDuration`](#formatmillistoduration) · [`formatMillisToShortDuration`](#formatmillistoshortduration) · [`formatSecondsToClockDuration`](#formatsecondstoclockduration) · [`formatTimeComponentsTo12Hour`](#formattimecomponentsto12hour) · [`formatTimeTo12Hour`](#formattimeto12hour) · [`getTimeComponents`](#gettimecomponents) · [`getTimeDifferenceInMillis`](#gettimedifferenceinmillis) · [`isTimeInRange`](#istimeinrange) · [`isValidTimeString`](#isvalidtimestring) · [`parseTimeString`](#parsetimestring)

### `addMinutesToTime`

Adds minutes to an HH:MM (or HH:MM:SS) time and returns HH:MM, wrapping around midnight; a negative amount subtracts. Seconds are dropped and fractional minutes are floored (`0.5` adds nothing, `-0.5` subtracts one). `""` for an invalid time or non-finite minutes.

```ts
addMinutesToTime(timeString: string | null | undefined, minutesToAdd: number): string
```

Example:

```ts
addMinutesToTime("14:30", 45); // "15:15"
```

### `convertTimeTo24Hour`

Converts 12-hour components to 24-hour ones: 12 AM is hour 0, 12 PM hour 12, and the period is read in any case. `null` unless `hours` is a whole number from 1 to 12, `minutes` one from 0 to 59 and the period AM or PM.

```ts
convertTimeTo24Hour(time: ConvertTimeTo24HourOptions): { hours: number; minutes: number } | null
```

Its options, `ConvertTimeTo24HourOptions`:

| Option    | Type                           | Description                                               |
| --------- | ------------------------------ | --------------------------------------------------------- |
| `hours`   | `number`                       | A whole number from 1 to 12; anything else gives `null`.  |
| `minutes` | `number`                       | A whole number from 0 to 59; anything else gives `null`.  |
| `period`  | `"AM" \| "PM" \| "am" \| "pm"` | Read in any case. 12 AM becomes hour 0 and 12 PM hour 12. |

Example:

```ts
convertTimeTo24Hour({ hours: 2, minutes: 30, period: "PM" }); // { hours: 14, minutes: 30 }
```

### `floorDateTimeLocalToHalfHour`

Floors a `YYYY-MM-DDTHH:mm` string — the value `<input type="datetime-local">` produces — to the preceding half-hour (`:00` or `:30`). The `:ss` or `:ss.sss` a `step` under 60 adds is accepted and dropped. `""` for anything else or a date or time that doesn't exist, including `null`.

```ts
floorDateTimeLocalToHalfHour(value: string | null | undefined): string
```

Example:

```ts
floorDateTimeLocalToHalfHour("2026-09-23T10:42"); // "2026-09-23T10:30"
```

### `floorDateTimeLocalToHour`

Floors a `YYYY-MM-DDTHH:mm` string — the value `<input type="datetime-local">` produces — to the top of its hour, for schedulers that only fire on the hour. The `:ss` or `:ss.sss` a `step` under 60 adds is accepted and dropped. `""` for anything else or a date or time that doesn't exist, including `null`.

```ts
floorDateTimeLocalToHour(value: string | null | undefined): string
```

Example:

```ts
floorDateTimeLocalToHour("2026-09-23T10:42"); // "2026-09-23T10:00"
```

### `formatDateToTime`

The HH:MM:SS time of a Date on a 24-hour clock, in the runtime's local time zone or in `timeZone` when given. `""` for an Invalid Date, `null` or an unknown zone.

```ts
formatDateToTime(date: Date | null | undefined, options?: FormatDateToTimeOptions): string
```

Its options, `FormatDateToTimeOptions`:

| Option     | Type                | Description                                                                       |
| ---------- | ------------------- | --------------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's; unknown gives "". |

Example:

```ts
formatDateToTime(new Date("2024-01-15T15:30:45Z"), { timeZone: "UTC" }); // "15:30:45"
```

### `formatMillisToClockDuration`

Formats a duration in milliseconds as HH:MM:SS, flooring partial seconds and letting hours pass 99 rather than wrap. A negative duration is its absolute value with a leading `-` (`-61000` → `"-00:01:01"`). `""` for `null`, `NaN` and ±Infinity.

```ts
formatMillisToClockDuration(ms: number | null | undefined): string
```

Example:

```ts
formatMillisToClockDuration(3661000); // "01:01:01"
```

### `formatMillisToDuration`

A duration in milliseconds as words through `Intl.DurationFormat`, naming each non-zero unit from days to seconds — "1 day, 1 hour, 1 minute, 1 second" with the defaults, `locale: "en"` and `style: "long"` (`"short"` and `"narrow"` abbreviate); an invalid locale falls back to the runtime's. English where the runtime lacks Intl.DurationFormat (React Native's Hermes). Partial seconds are floored, so under a second is "0 seconds"; a negative one leads with "-" ("-1 minute, 1 second"). `""` for `null`, `NaN`, ±Infinity.

```ts
formatMillisToDuration(ms: number | null | undefined, options?: FormatMillisToDurationOptions | null): string
```

Its options, `FormatMillisToDurationOptions`:

| Option   | Type                       | Description                                                                   |
| -------- | -------------------------- | ----------------------------------------------------------------------------- |
| `locale` | `string` (optional)        | Defaults to "en"; an invalid one falls back to the runtime's.                 |
| `style`  | `DurationStyle` (optional) | Defaults to "long"; "short" and "narrow" abbreviate the units ("1 hr", "1h"). |

Example:

```ts
formatMillisToDuration(90061000); // "1 day, 1 hour, 1 minute, 1 second"
```

### `formatMillisToShortDuration`

A duration in milliseconds as hours and minutes through `Intl.DurationFormat` — "2h 30m" with the defaults, `locale: "en"` and `style: "narrow"`; `style: "long"` gives "2 hours, 30 minutes" for an `aria-label`. An invalid locale falls back to the runtime's; English where the runtime lacks Intl.DurationFormat (React Native's Hermes). Days roll into hours and partial minutes are floored, so under a minute is "0m"; a negative one leads with "-" ("-2h 30m"). `""` for `null`, `NaN` and ±Infinity.

```ts
formatMillisToShortDuration(ms: number | null | undefined, options?: FormatMillisToShortDurationOptions | null): string
```

Its options, `FormatMillisToShortDurationOptions`:

| Option   | Type                       | Description                                                          |
| -------- | -------------------------- | -------------------------------------------------------------------- |
| `locale` | `string` (optional)        | Defaults to "en"; an invalid one falls back to the runtime's.        |
| `style`  | `DurationStyle` (optional) | Defaults to "narrow" ("2h 30m"); "long" gives "2 hours, 30 minutes". |

Example:

```ts
formatMillisToShortDuration(9000000); // "2h 30m"
```

### `formatSecondsToClockDuration`

Formats a duration in seconds as HH:MM:SS, or MM:SS when `includeHours` is `false` and there are no hours. Fractional seconds are floored; a negative duration is its absolute value with a leading `-` (`-61` → `"-00:01:01"`). `""` for `null`, `NaN` and ±Infinity.

```ts
formatSecondsToClockDuration(totalSeconds: number | null | undefined, includeHours: boolean = true): string
```

Example:

```ts
formatSecondsToClockDuration(3661); // "01:01:01"
```

### `formatTimeComponentsTo12Hour`

Converts 24-hour components to a localized 12-hour string: midnight is "12:00 AM", noon "12:00 PM" with the default `locale`, `"en-US"`; an invalid locale falls back to the runtime's. `""` unless `hours` is a whole number from 0 to 23 and `minutes` one from 0 to 59.

```ts
formatTimeComponentsTo12Hour(time: FormatTimeComponentsTo12HourOptions): string
```

Its options, `FormatTimeComponentsTo12HourOptions`:

| Option    | Type                | Description                                                         |
| --------- | ------------------- | ------------------------------------------------------------------- |
| `hours`   | `number`            | 24-hour clock, a whole number from 0 to 23; anything else gives "". |
| `minutes` | `number`            | A whole number from 0 to 59; anything else gives "".                |
| `locale`  | `string` (optional) | Defaults to "en-US"; an invalid one falls back to the runtime's.    |

Example:

```ts
formatTimeComponentsTo12Hour({ hours: 14, minutes: 30 }); // "2:30 PM"
```

### `formatTimeTo12Hour`

Formats an HH:MM or HH:MM:SS time on a 24-hour clock as a localized 12-hour string, dropping any seconds — "2:30 PM" with the default `locale`, `"en-US"`; an invalid locale falls back to the runtime's. `""` for anything `isValidTimeString` rejects, such as `"24:00"`, `"25:99"` or `null`.

```ts
formatTimeTo12Hour(time: string | null | undefined, options?: FormatTimeTo12HourOptions | null): string
```

Its options, `FormatTimeTo12HourOptions`:

| Option   | Type                | Description                                                      |
| -------- | ------------------- | ---------------------------------------------------------------- |
| `locale` | `string` (optional) | Defaults to "en-US"; an invalid one falls back to the runtime's. |

Example:

```ts
formatTimeTo12Hour("14:30"); // "2:30 PM"
```

### `getTimeComponents`

The local hours, minutes and seconds of a Date, as numbers. `null` for an Invalid Date or `null`.

```ts
getTimeComponents(date: Date | null | undefined): { hours: number; minutes: number; seconds: number } | null
```

Example:

```ts
getTimeComponents(new Date(2024, 0, 15, 15, 30, 45)); // { hours: 15, minutes: 30, seconds: 45 }
```

### `getTimeDifferenceInMillis`

The signed difference in milliseconds from one HH:MM or HH:MM:SS time to another on the same day — negative when `endTime` is earlier. `NaN` when either time is invalid or `null`.

```ts
getTimeDifferenceInMillis(startTime: string | null | undefined, endTime: string | null | undefined): number
```

Example:

```ts
getTimeDifferenceInMillis("14:00", "16:30"); // 9000000
```

### `isTimeInRange`

Checks whether an HH:MM (or HH:MM:SS) time is within an inclusive range. A `start` later than `end` is a range across midnight (`"23:00"` is in 22:00–06:00). `false` if any time is invalid or `null`.

```ts
isTimeInRange(time: string | null | undefined, range: IsTimeInRangeOptions): boolean
```

Its options, `IsTimeInRangeOptions`:

| Option  | Type                          | Description                                                                       |
| ------- | ----------------------------- | --------------------------------------------------------------------------------- |
| `start` | `string \| null \| undefined` | HH:MM or HH:MM:SS, inclusive. Later than `end`, the range crosses midnight.       |
| `end`   | `string \| null \| undefined` | HH:MM or HH:MM:SS, inclusive. An invalid or `null` bound makes the check `false`. |

Example:

```ts
isTimeInRange("14:00", { start: "09:00", end: "17:00" }); // true
```

### `isValidTimeString`

Checks whether a string is a valid HH:MM or HH:MM:SS time on a 24-hour clock (a one-digit hour is allowed). `false` for anything else, including `"24:00"` and `null`.

```ts
isValidTimeString(timeString: string | null | undefined): boolean
```

Example:

```ts
isValidTimeString("25:00"); // false
```

### `parseTimeString`

Parses an HH:MM or HH:MM:SS time on a 24-hour clock (a one-digit hour is allowed) into numbers, with seconds `0` when absent. `null` for anything `isValidTimeString` rejects — `"25:00"`, `"2:30 PM"`, `""`, `null` — never a guessed zero.

```ts
parseTimeString(timeString: string | null | undefined): { hours: number; minutes: number; seconds: number } | null
```

Example:

```ts
parseTimeString("14:30"); // { hours: 14, minutes: 30, seconds: 0 }
```
