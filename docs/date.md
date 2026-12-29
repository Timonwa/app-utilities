# `date`

[← All modules](README.md)

Parse, compare, shift and format Dates, ISO strings and millis, in the time zone and locale you choose. Import from `@timonwa/app-utilities`.

A typical use:

```ts
formatDateToRelative(post.createdAt, { locale: "en" }); // "2 hours ago"
const due = addMonthsToDate(new Date(), 1); // clamps: Jan 31 + 1mo = Feb 28/29
getTodayIsoDate({ timeZone: "Africa/Lagos" }); // that zone's calendar date, never UTC-shifted
const startsAt = parseDateTimeLocal(form.startsAt, { timeZone: "Africa/Lagos" }); // Date | null
const maxAge = getSecondsUntilIsoDate(session.expiresAt); // for a cookie; 0 once it has expired
```

## Functions

[`addDaysToDate`](#adddaystodate) · [`addDaysToIsoDate`](#adddaystoisodate) · [`addDaysToMillis`](#adddaystomillis) · [`addHoursToDate`](#addhourstodate) · [`addHoursToIsoDate`](#addhourstoisodate) · [`addHoursToMillis`](#addhourstomillis) · [`addMinutesToDate`](#addminutestodate) · [`addMinutesToIsoDate`](#addminutestoisodate) · [`addMinutesToMillis`](#addminutestomillis) · [`addMonthsToDate`](#addmonthstodate) · [`addMonthsToIsoDate`](#addmonthstoisodate) · [`addMonthsToMillis`](#addmonthstomillis) · [`addYearsToDate`](#addyearstodate) · [`addYearsToIsoDate`](#addyearstoisodate) · [`addYearsToMillis`](#addyearstomillis) · [`compareDates`](#comparedates) · [`compareIsoDates`](#compareisodates) · [`convertDateToIsoString`](#convertdatetoisostring) · [`convertDateToMillis`](#convertdatetomillis) · [`convertDateToUnixSeconds`](#convertdatetounixseconds) · [`convertIsoStringToDate`](#convertisostringtodate) · [`convertIsoStringToMillis`](#convertisostringtomillis) · [`convertIsoStringToUnixSeconds`](#convertisostringtounixseconds) · [`convertMillisToDate`](#convertmillistodate) · [`convertMillisToIsoString`](#convertmillistoisostring) · [`convertMillisToUnixSeconds`](#convertmillistounixseconds) · [`convertUnixSecondsToDate`](#convertunixsecondstodate) · [`convertUnixSecondsToIsoString`](#convertunixsecondstoisostring) · [`convertUnixSecondsToMillis`](#convertunixsecondstomillis) · [`createDateFromComponents`](#createdatefromcomponents) · [`extractDateFromIsoString`](#extractdatefromisostring) · [`extractTimeFromIsoString`](#extracttimefromisostring) · [`formatDateToDateTimeLocal`](#formatdatetodatetimelocal) · [`formatDateToIsoDate`](#formatdatetoisodate) · [`formatDateToReadableDate`](#formatdatetoreadabledate) · [`formatDateToReadableDateTime`](#formatdatetoreadabledatetime) · [`formatDateToRelative`](#formatdatetorelative) · [`formatDateToRelativeShort`](#formatdatetorelativeshort) · [`formatDateToShortDate`](#formatdatetoshortdate) · [`formatIsoToOrdinalDate`](#formatisotoordinaldate) · [`formatIsoToReadableDate`](#formatisotoreadabledate) · [`formatIsoToReadableDateTime`](#formatisotoreadabledatetime) · [`formatIsoToRelative`](#formatisotorelative) · [`formatIsoToRelativeShort`](#formatisotorelativeshort) · [`formatIsoToShortDate`](#formatisotoshortdate) · [`formatMillisToIsoDate`](#formatmillistoisodate) · [`formatMillisToReadableDate`](#formatmillistoreadabledate) · [`formatMillisToReadableDateTime`](#formatmillistoreadabledatetime) · [`formatMillisToRelative`](#formatmillistorelative) · [`formatMillisToRelativeShort`](#formatmillistorelativeshort) · [`formatMillisToShortDate`](#formatmillistoshortdate) · [`getCurrentDate`](#getcurrentdate) · [`getCurrentIsoString`](#getcurrentisostring) · [`getCurrentMillis`](#getcurrentmillis) · [`getCurrentUnixSeconds`](#getcurrentunixseconds) · [`getCurrentYear`](#getcurrentyear) · [`getDaysBetweenDates`](#getdaysbetweendates) · [`getDaysBetweenIsoDates`](#getdaysbetweenisodates) · [`getEndOfDay`](#getendofday) · [`getEndOfDayMillis`](#getendofdaymillis) · [`getEndOfMonth`](#getendofmonth) · [`getEndOfMonthMillis`](#getendofmonthmillis) · [`getEndOfTodayMillis`](#getendoftodaymillis) · [`getMillisDifference`](#getmillisdifference) · [`getMillisSinceDate`](#getmillissincedate) · [`getMillisSinceIsoDate`](#getmillissinceisodate) · [`getMillisSinceMillis`](#getmillissincemillis) · [`getMillisUntilDate`](#getmillisuntildate) · [`getMillisUntilIsoDate`](#getmillisuntilisodate) · [`getMillisUntilMillis`](#getmillisuntilmillis) · [`getNextWeekdayDate`](#getnextweekdaydate) · [`getSecondsSinceDate`](#getsecondssincedate) · [`getSecondsSinceIsoDate`](#getsecondssinceisodate) · [`getSecondsSinceMillis`](#getsecondssincemillis) · [`getSecondsUntilDate`](#getsecondsuntildate) · [`getSecondsUntilIsoDate`](#getsecondsuntilisodate) · [`getSecondsUntilMillis`](#getsecondsuntilmillis) · [`getStartOfDay`](#getstartofday) · [`getStartOfDayMillis`](#getstartofdaymillis) · [`getStartOfMonth`](#getstartofmonth) · [`getStartOfMonthMillis`](#getstartofmonthmillis) · [`getStartOfTodayMillis`](#getstartoftodaymillis) · [`getTimeZoneOffsetInMinutes`](#gettimezoneoffsetinminutes) · [`getTodayIsoDate`](#gettodayisodate) · [`isDateInFuture`](#isdateinfuture) · [`isDateInPast`](#isdateinpast) · [`isDateToday`](#isdatetoday) · [`isIsoDateAfter`](#isisodateafter) · [`isIsoDateBefore`](#isisodatebefore) · [`isIsoDateInFuture`](#isisodateinfuture) · [`isIsoDateInPast`](#isisodateinpast) · [`isIsoDateToday`](#isisodatetoday) · [`isMillisInFuture`](#ismillisinfuture) · [`isMillisInPast`](#ismillisinpast) · [`isMillisToday`](#ismillistoday) · [`isUnixSecondsInFuture`](#isunixsecondsinfuture) · [`isUnixSecondsInPast`](#isunixsecondsinpast) · [`isUnixSecondsToday`](#isunixsecondstoday) · [`isValidDate`](#isvaliddate) · [`isValidIsoDate`](#isvalidisodate) · [`isValidIsoDateTime`](#isvalidisodatetime) · [`isValidMillis`](#isvalidmillis) · [`isValidUnixSeconds`](#isvalidunixseconds) · [`parseDateTimeLocal`](#parsedatetimelocal) · [`subtractDaysFromDate`](#subtractdaysfromdate) · [`subtractDaysFromIsoDate`](#subtractdaysfromisodate) · [`subtractDaysFromMillis`](#subtractdaysfrommillis) · [`subtractHoursFromDate`](#subtracthoursfromdate) · [`subtractHoursFromIsoDate`](#subtracthoursfromisodate) · [`subtractHoursFromMillis`](#subtracthoursfrommillis) · [`subtractMinutesFromDate`](#subtractminutesfromdate) · [`subtractMinutesFromIsoDate`](#subtractminutesfromisodate) · [`subtractMinutesFromMillis`](#subtractminutesfrommillis) · [`subtractMonthsFromDate`](#subtractmonthsfromdate) · [`subtractMonthsFromIsoDate`](#subtractmonthsfromisodate) · [`subtractMonthsFromMillis`](#subtractmonthsfrommillis) · [`subtractYearsFromDate`](#subtractyearsfromdate) · [`subtractYearsFromIsoDate`](#subtractyearsfromisodate) · [`subtractYearsFromMillis`](#subtractyearsfrommillis)

### `addDaysToDate`

Adds calendar days to a date on the runtime's local calendar, keeping the time of day across DST; a fraction then adds that share of 24 hours (1.5 is a day and 12 hours). Invalid Date for `null`.

```ts
addDaysToDate(date: Date | null | undefined, days: number): Date
```

Example:

```ts
addDaysToDate(new Date(2024, 0, 1), 5).toDateString(); // "Sat Jan 06 2024"
```

### `addDaysToIsoDate`

Adds calendar days to an ISO string, keeping the time of day, and returns a full ISO string; a fraction then adds that share of 24 hours. Uses the runtime's local zone, or `timeZone`'s wall clock when given (a string with no offset is then read there too), so a server and a browser agree across DST. `""` for a string that isn't ISO, `null`, an unknown zone or a result out of range.

```ts
addDaysToIsoDate(isoString: string | null | undefined, days: number, options?: AddDaysToIsoDateOptions): string
```

Its options, `AddDaysToIsoDateOptions`:

| Option     | Type                | Description                                                                                                                   |
| ---------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. A string with no offset is read as wall time there. |

Example:

```ts
addDaysToIsoDate("2024-01-15T12:00:00.000Z", 5); // "2024-01-20T12:00:00.000Z"
```

### `addDaysToMillis`

Adds days to a millis timestamp. Without `timeZone` a day is exactly 24 hours, so the wall time moves an hour across DST; with one it adds calendar days on that zone's wall clock, keeping the time of day. Either way a fraction adds that share of 24 hours. `NaN` for `null`, an invalid timestamp with a zone, or an unknown zone.

```ts
addDaysToMillis(millis: number | null | undefined, days: number, options?: AddDaysToMillisOptions): number
```

Its options, `AddDaysToMillisOptions`:

| Option     | Type                | Description                                                                     |
| ---------- | ------------------- | ------------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | Counts calendar days in this IANA zone; without one, a day is exactly 24 hours. |

Example:

```ts
addDaysToMillis(Date.UTC(2024, 0, 15), 5); // 1705708800000
```

### `addHoursToDate`

Adds exact hours to a Date — elapsed time, so +2 hours across a DST change is still two hours later, and a fraction counts (1.5 is 90 minutes). Invalid Date for `null`.

```ts
addHoursToDate(date: Date | null | undefined, hours: number): Date
```

Example:

```ts
addHoursToDate(new Date("2024-01-15T10:00:00Z"), 3).toISOString(); // "2024-01-15T13:00:00.000Z"
```

### `addHoursToIsoDate`

Adds exact hours to an ISO string and returns a full ISO string, so +2 hours across a DST change is two hours later; a bare YYYY-MM-DD starts from local midnight. `""` for a string that isn't ISO, `null`, or a result beyond a Date's range.

```ts
addHoursToIsoDate(isoString: string | null | undefined, hours: number): string
```

Example:

```ts
addHoursToIsoDate("2024-01-15T10:00:00.000Z", 3); // "2024-01-15T13:00:00.000Z"
```

### `addHoursToMillis`

Adds exact hours to a millis timestamp. `NaN` for `null`.

```ts
addHoursToMillis(millis: number | null | undefined, hours: number): number
```

Example:

```ts
addHoursToMillis(Date.UTC(2024, 0, 15, 10), 3); // 1705323600000
```

### `addMinutesToDate`

Adds exact minutes to a Date — elapsed time, so the result is right across a DST change, and a fraction counts (1.5 is 90 seconds). Invalid Date for `null`.

```ts
addMinutesToDate(date: Date | null | undefined, minutes: number): Date
```

Example:

```ts
addMinutesToDate(new Date("2024-01-15T10:00:00Z"), 30).toISOString(); // "2024-01-15T10:30:00.000Z"
```

### `addMinutesToIsoDate`

Adds exact minutes to an ISO string and returns a full ISO string, so the result is right across a DST change; a bare YYYY-MM-DD starts from local midnight. `""` for a string that isn't ISO, `null`, or a result beyond a Date's range.

```ts
addMinutesToIsoDate(isoString: string | null | undefined, minutes: number): string
```

Example:

```ts
addMinutesToIsoDate("2024-01-15T10:00:00.000Z", 30); // "2024-01-15T10:30:00.000Z"
```

### `addMinutesToMillis`

Adds exact minutes to a millis timestamp. `NaN` for `null`.

```ts
addMinutesToMillis(millis: number | null | undefined, minutes: number): number
```

Example:

```ts
addMinutesToMillis(Date.UTC(2024, 0, 15, 10), 30); // 1705314600000
```

### `addMonthsToDate`

Adds months, clamping to the last day when the target month is shorter — Jan 31 + 1 month is Feb 29/28, not Mar 2/3 the way a raw `setMonth` overflows. Uses the runtime's local time zone; Invalid Date for `null`.

```ts
addMonthsToDate(date: Date | null | undefined, months: number): Date
```

Example:

```ts
addMonthsToDate(new Date(2024, 0, 31), 1).toDateString(); // "Thu Feb 29 2024"
```

### `addMonthsToIsoDate`

Adds calendar months to an ISO string, clamping to the target month's last day (Jan 31 + 1 month is Feb 29). Uses the runtime's local time zone, so a UTC server and a New York browser can disagree; a `timeZone` gives one answer everywhere and reads a string with no offset there, moving a DST-skipped wall time forward by the gap and taking the earlier of a repeated one. `""` for a string that isn't ISO, `null` or an unknown zone.

```ts
addMonthsToIsoDate(isoString: string | null | undefined, months: number, options?: AddMonthsToIsoDateOptions): string
```

Its options, `AddMonthsToIsoDateOptions`:

| Option     | Type                | Description                                                                                                                   |
| ---------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. A string with no offset is read as wall time there. |

Example:

```ts
addMonthsToIsoDate("2024-01-31T17:00:00.000Z", 1, { timeZone: "America/New_York" }); // "2024-02-29T17:00:00.000Z"
```

### `addMonthsToMillis`

Adds calendar months to a millis timestamp, clamping to the target month's last day (Jan 31 + 1 month is Feb 29). Without `timeZone` it uses the runtime's local time zone, so a UTC server and a New York browser can disagree; a `timeZone` gives one answer everywhere, moving a DST-skipped wall time forward by the gap and taking the earlier of a repeated one. `NaN` for `null`, an invalid timestamp or an unknown zone.

```ts
addMonthsToMillis(millis: number | null | undefined, months: number, options?: AddMonthsToMillisOptions): number
```

Its options, `AddMonthsToMillisOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
addMonthsToMillis(Date.UTC(2024, 0, 31, 12), 1, { timeZone: "UTC" }); // 1709208000000
```

### `addYearsToDate`

Adds years, clamping Feb 29 to Feb 28 in a non-leap target year rather than overflowing to Mar 1. Uses the runtime's local time zone; Invalid Date for `null`.

```ts
addYearsToDate(date: Date | null | undefined, years: number): Date
```

Example:

```ts
addYearsToDate(new Date(2024, 1, 29), 1).toDateString(); // "Fri Feb 28 2025"
```

### `addYearsToIsoDate`

Adds calendar years to an ISO string, clamping Feb 29 to Feb 28 in a non-leap target year. Uses the runtime's local time zone, so a UTC server and a New York browser can disagree; a `timeZone` gives one answer everywhere and reads a string with no offset there, moving a DST-skipped wall time forward by the gap and taking the earlier of a repeated one. `""` for a string that isn't ISO, `null` or an unknown zone.

```ts
addYearsToIsoDate(isoString: string | null | undefined, years: number, options?: AddYearsToIsoDateOptions): string
```

Its options, `AddYearsToIsoDateOptions`:

| Option     | Type                | Description                                                                                                                   |
| ---------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. A string with no offset is read as wall time there. |

Example:

```ts
addYearsToIsoDate("2024-02-29T12:00:00.000Z", 1, { timeZone: "UTC" }); // "2025-02-28T12:00:00.000Z"
```

### `addYearsToMillis`

Adds calendar years to a millis timestamp, clamping Feb 29 to Feb 28 in a non-leap target year. Without `timeZone` it uses the runtime's local calendar, so a UTC server and a New York browser can disagree; a `timeZone` gives one answer everywhere, moving a DST-skipped wall time forward by the gap and taking the earlier of a repeated one. `NaN` for `null`, an invalid timestamp or an unknown zone.

```ts
addYearsToMillis(millis: number | null | undefined, years: number, options?: AddYearsToMillisOptions): number
```

Its options, `AddYearsToMillisOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
addYearsToMillis(Date.UTC(2024, 1, 29, 12), 1, { timeZone: "UTC" }); // 1740744000000
```

### `compareDates`

Comparator for sorting Dates — `dates.sort(compareDates)` ascends. Returns -1, 0, or 1, matching `compareIsoDates`. An Invalid Date or `null` sorts last, and two of them compare equal.

```ts
compareDates(dateA: Date | null | undefined, dateB: Date | null | undefined): number
```

Example:

```ts
compareDates(new Date(2024, 1, 1), new Date(2024, 0, 1)); // 1
```

### `compareIsoDates`

Comparator for ISO strings — -1, 0 or 1, so `isoStrings.sort(compareIsoDates)` ascends. A bare YYYY-MM-DD means local midnight, so it sorts correctly against local date-times. A string that isn't ISO, or `null`, sorts last, and two of them compare equal.

```ts
compareIsoDates(isoA: string | null | undefined, isoB: string | null | undefined): number
```

Example:

```ts
compareIsoDates("2024-01-15", "2024-01-16"); // -1
```

### `convertDateToIsoString`

Converts a Date to a full ISO 8601 string in UTC. `""` for an Invalid Date or `null`, where `toISOString()` would throw.

```ts
convertDateToIsoString(date: Date | null | undefined): string
```

Example:

```ts
convertDateToIsoString(new Date(Date.UTC(2024, 0, 15, 10, 30))); // "2024-01-15T10:30:00.000Z"
```

### `convertDateToMillis`

Converts a Date to milliseconds since the Unix epoch. `NaN` for an Invalid Date or `null`, never the epoch.

```ts
convertDateToMillis(date: Date | null | undefined): number
```

Example:

```ts
convertDateToMillis(new Date(Date.UTC(2024, 0, 15))); // 1705276800000
```

### `convertDateToUnixSeconds`

Converts a Date to seconds since the Unix epoch. Exact, so milliseconds stay as a fraction; wrap it in `Math.floor` for an API that takes whole seconds. `NaN` for an Invalid Date or `null`, never the epoch.

```ts
convertDateToUnixSeconds(date: Date | null | undefined): number
```

Example:

```ts
convertDateToUnixSeconds(new Date(Date.UTC(2024, 0, 15))); // 1705276800
```

### `convertIsoStringToDate`

Converts an ISO 8601 string — extended or basic, including week and ordinal dates — to a Date: a date with no time, or a time with no offset, is local time; a Z or offset gives that exact instant. `null` for `null`, other date formats and impossible dates like 2024-02-31, the same inputs `convertIsoStringToMillis` rejects.

```ts
convertIsoStringToDate(isoString: string | null | undefined): Date | null
```

Example:

```ts
convertIsoStringToDate("2024-01-15T10:30:00.000Z")?.getTime(); // 1705314600000
```

### `convertIsoStringToMillis`

Converts an ISO 8601 string to Unix milliseconds, reading it exactly as `convertIsoStringToDate` does: a bare YYYY-MM-DD is local midnight. `null` for `null` or a string that isn't ISO, rather than `NaN`, which silently poisons any arithmetic.

```ts
convertIsoStringToMillis(isoString: string | null | undefined): number | null
```

Example:

```ts
convertIsoStringToMillis("1970-01-01T00:00:01.000Z"); // 1000
```

### `convertIsoStringToUnixSeconds`

Converts an ISO 8601 string to Unix seconds, reading it exactly as `convertIsoStringToDate` does: a bare YYYY-MM-DD is local midnight. Milliseconds stay as a fraction. `null` for `null` or a string that isn't ISO, rather than `NaN`, which silently poisons any arithmetic.

```ts
convertIsoStringToUnixSeconds(isoString: string | null | undefined): number | null
```

Example:

```ts
convertIsoStringToUnixSeconds("2024-01-15T00:00:00.000Z"); // 1705276800
```

### `convertMillisToDate`

Converts milliseconds since the Unix epoch to a Date. Invalid Date for `null`, `NaN` or millis beyond a Date's range, never the epoch.

```ts
convertMillisToDate(millis: number | null | undefined): Date
```

Example:

```ts
convertMillisToDate(1705276800000).toISOString(); // "2024-01-15T00:00:00.000Z"
```

### `convertMillisToIsoString`

Converts milliseconds since the Unix epoch to a full ISO 8601 string in UTC. `""` for `null`, `NaN` or millis beyond a Date's range, where `toISOString()` would throw.

```ts
convertMillisToIsoString(millis: number | null | undefined): string
```

Example:

```ts
convertMillisToIsoString(1705276800000); // "2024-01-15T00:00:00.000Z"
```

### `convertMillisToUnixSeconds`

Converts milliseconds since the Unix epoch to seconds. Exact, so 1500 is 1.5; wrap it in `Math.floor` for an API that takes whole seconds. `NaN` for `null`, `NaN` or millis beyond a Date's range, never the epoch.

```ts
convertMillisToUnixSeconds(millis: number | null | undefined): number
```

Example:

```ts
convertMillisToUnixSeconds(1705276800000); // 1705276800
```

### `convertUnixSecondsToDate`

Converts seconds since the Unix epoch to a Date, keeping a fraction to the millisecond. Invalid Date for `null`, `NaN` or seconds beyond a Date's range, never the epoch.

```ts
convertUnixSecondsToDate(unixSeconds: number | null | undefined): Date
```

Example:

```ts
convertUnixSecondsToDate(1705276800).toISOString(); // "2024-01-15T00:00:00.000Z"
```

### `convertUnixSecondsToIsoString`

Converts seconds since the Unix epoch to a full ISO 8601 string in UTC, keeping a fraction to the millisecond. `""` for `null`, `NaN` or seconds beyond a Date's range, where `toISOString()` would throw.

```ts
convertUnixSecondsToIsoString(unixSeconds: number | null | undefined): string
```

Example:

```ts
convertUnixSecondsToIsoString(1705276800); // "2024-01-15T00:00:00.000Z"
```

### `convertUnixSecondsToMillis`

Converts seconds since the Unix epoch to milliseconds. A fraction gives whole millis, so a value from `convertMillisToUnixSeconds` comes back exactly. `NaN` for `null`, `NaN` or seconds beyond a Date's range, never the epoch.

```ts
convertUnixSecondsToMillis(unixSeconds: number | null | undefined): number
```

Example:

```ts
convertUnixSecondsToMillis(1705276800); // 1705276800000
```

### `createDateFromComponents`

Creates a local-midnight Date from a year, a 1-indexed month and a day; out-of-range days roll over as they do in `Date` (day 0 is the previous month's last). Years 0–99 stay as given, unlike `new Date(99, 0)`, which means 1999. Invalid Date when a component isn't a finite number.

```ts
createDateFromComponents(components: CreateDateFromComponentsOptions): Date
```

Its options, `CreateDateFromComponentsOptions`:

| Option  | Type     | Description                                                                    |
| ------- | -------- | ------------------------------------------------------------------------------ |
| `year`  | `number` | Taken as given, so 99 is the year 99, not 1999.                                |
| `month` | `number` | 1 is January. Values outside 1–12 roll over into other years, as in `Date`.    |
| `day`   | `number` | Day of the month. Out of range rolls over: 0 is the previous month's last day. |

Example:

```ts
createDateFromComponents({ year: 2024, month: 1, day: 15 }).toDateString(); // "Mon Jan 15 2024"
```

### `extractDateFromIsoString`

The date part of an ISO string as written, before the `T` or space — no time zone conversion. `undefined` for `null` or a string that isn't ISO.

```ts
extractDateFromIsoString(isoString: string | null | undefined): string | undefined
```

Example:

```ts
extractDateFromIsoString("2024-01-15T10:30:00.000Z"); // "2024-01-15"
```

### `extractTimeFromIsoString`

The time part of an ISO string as written, after the `T` or space and with any offset — no time zone conversion. `undefined` for a date-only string, `null` or a string that isn't ISO.

```ts
extractTimeFromIsoString(isoString: string | null | undefined): string | undefined
```

Example:

```ts
extractTimeFromIsoString("2024-01-15T10:30:00.000Z"); // "10:30:00.000Z"
```

### `formatDateToDateTimeLocal`

The `<input type="datetime-local">` value ("2026-03-08T14:30") for an instant on an IANA zone's wall clock — the inverse of `parseDateTimeLocal`. `includeSeconds` adds ":ss". `""` for an invalid date or an unknown zone.

```ts
formatDateToDateTimeLocal(date: Date | null | undefined, options: FormatDateToDateTimeLocalOptions): string
```

Its options, `FormatDateToDateTimeLocalOptions`:

| Option           | Type                 | Description                                                              |
| ---------------- | -------------------- | ------------------------------------------------------------------------ |
| `timeZone`       | `string`             | An IANA zone such as "Africa/Lagos"; the value is wall-clock time there. |
| `includeSeconds` | `boolean` (optional) | Appends ":ss" to the value. Defaults to `false`.                         |

Example:

```ts
formatDateToDateTimeLocal(new Date("2026-03-08T13:30:00Z"), { timeZone: "Africa/Lagos" }); // "2026-03-08T14:30"
```

### `formatDateToIsoDate`

The calendar date of an instant as YYYY-MM-DD — in the runtime's local zone, or in `timeZone` when given, which a server needs because its own zone is usually UTC. Deliberately not `toISOString().slice(0, 10)`, which returns the UTC date: yesterday near midnight anywhere east of UTC. `""` for an invalid date, `null`, or an unknown `timeZone`.

```ts
formatDateToIsoDate(date: Date | null | undefined, options?: FormatDateToIsoDateOptions): string
```

Its options, `FormatDateToIsoDateOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
formatDateToIsoDate(new Date("2026-03-08T23:30:00Z"), { timeZone: "Africa/Lagos" }); // "2026-03-09"
```

### `formatDateToReadableDate`

A localized long date — "January 15, 2024" in en-US. `locale` defaults to the runtime's, and the day is the runtime's local one unless `timeZone` is set. Other Intl options adjust it; a `dateStyle` or `timeStyle` replaces the long-date defaults. `""` for an invalid date, `null` or options Intl rejects.

```ts
formatDateToReadableDate(date: Date | null | undefined, options?: FormatDateToReadableDateOptions): string
```

Its options, `FormatDateToReadableDateOptions`:

| Option   | Type                | Description                                                                   |
| -------- | ------------------- | ----------------------------------------------------------------------------- |
| `locale` | `string` (optional) | A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. |

It also accepts every option of [`Intl.DateTimeFormatOptions`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat#options), passed to Intl.

Example:

```ts
formatDateToReadableDate(new Date(2024, 0, 15), { locale: "en-US" }); // "January 15, 2024"
```

### `formatDateToReadableDateTime`

A localized long date with the time — "January 15, 2024 at 3:30 PM" in en-US. `locale` defaults to the runtime's, and the time zone is the runtime's local one unless you pass `timeZone`. `""` for an invalid date, `null` or an unknown zone.

```ts
formatDateToReadableDateTime(date: Date | null | undefined, options?: FormatDateToReadableDateTimeOptions): string
```

Its options, `FormatDateToReadableDateTimeOptions`:

| Option     | Type                | Description                                                                   |
| ---------- | ------------------- | ----------------------------------------------------------------------------- |
| `locale`   | `string` (optional) | A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone.     |

Example:

```ts
formatDateToReadableDateTime(new Date(2024, 0, 15, 15, 30), { locale: "en-US" }); // "January 15, 2024 at 3:30 PM"
```

### `formatDateToRelative`

Localized relative time through `Intl.RelativeTimeFormat` — "2 hours ago", "in 3 days", "yesterday", "now". `locale` defaults to the runtime's, which an invalid one falls back to. English where the runtime lacks Intl.RelativeTimeFormat (React Native's Hermes); install a polyfill there. Rounds to the nearest unit and carries a full one up, so 59.6 seconds is "1 minute ago". `""` for an invalid date or `null`.

```ts
formatDateToRelative(date: Date | null | undefined, options?: FormatDateToRelativeOptions | null): string
```

Its options, `FormatDateToRelativeOptions`:

| Option   | Type                | Description                                                                   |
| -------- | ------------------- | ----------------------------------------------------------------------------- |
| `locale` | `string` (optional) | A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. |

Example:

```ts
formatDateToRelative(new Date(Date.now() - 3_600_000), { locale: "en" }); // "1 hour ago"
```

### `formatDateToRelativeShort`

Compact relative time for tight UI — "5m ago", "2h ago", "in 3d", or "now" within half a second — through `Intl.RelativeTimeFormat`'s narrow style. `locale` defaults to `"en"`; an invalid one falls back to the runtime's. English where the runtime lacks Intl.RelativeTimeFormat (React Native's Hermes); install a polyfill there. Rounds to the nearest unit and carries a full one up, so 59.6 seconds is "1m ago". `""` for an invalid date or `null`.

```ts
formatDateToRelativeShort(date: Date | null | undefined, options?: FormatDateToRelativeShortOptions | null): string
```

Its options, `FormatDateToRelativeShortOptions`:

| Option   | Type                | Description                                                                      |
| -------- | ------------------- | -------------------------------------------------------------------------------- |
| `locale` | `string` (optional) | A BCP 47 tag such as "fr". Defaults to "en"; an invalid one gives the runtime's. |

Example:

```ts
formatDateToRelativeShort(new Date(Date.now() - 300_000)); // "5m ago"
```

### `formatDateToShortDate`

A localized numeric date — "1/15/24" in en-US, "15/01/24" in en-GB. Locale-aware on purpose: a hardcoded MM/DD/YYYY shows US ordering to everyone. `locale` defaults to the runtime's, and the day is the runtime's local one unless you pass `timeZone`. `""` for an invalid date, `null` or an unknown zone.

```ts
formatDateToShortDate(date: Date | null | undefined, options?: FormatDateToShortDateOptions): string
```

Its options, `FormatDateToShortDateOptions`:

| Option     | Type                | Description                                                                   |
| ---------- | ------------------- | ----------------------------------------------------------------------------- |
| `locale`   | `string` (optional) | A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone.     |

Example:

```ts
formatDateToShortDate(new Date(2024, 0, 15), { locale: "en-US" }); // "1/15/24"
```

### `formatIsoToOrdinalDate`

An ISO string as an ordinal date — "22nd Jun, 2023" — for no `locale` or an English one; any other locale gets Intl's day, short month and year ("22. Juni 2023" in de), and an invalid one the runtime's. A bare YYYY-MM-DD is that calendar day; the day is the runtime's local one, or `timeZone`'s when given, which also reads a string with no offset. `""` for a string that isn't ISO, `null` or an unknown zone.

```ts
formatIsoToOrdinalDate(isoString: string | null | undefined, options?: FormatIsoToOrdinalDateOptions | null): string
```

Its options, `FormatIsoToOrdinalDateOptions`:

| Option     | Type                | Description                                                                                                                          |
| ---------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `locale`   | `string` (optional) | Omitted or English gives "22nd Jun, 2023"; another BCP 47 tag uses Intl's format. An invalid one falls back to the runtime's locale. |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. A string with no offset is read as wall time there.        |

Example:

```ts
formatIsoToOrdinalDate("2023-06-22"); // "22nd Jun, 2023"
```

### `formatIsoToReadableDate`

An ISO string as a localized long date — "January 15, 2024" in en-US. `locale` defaults to the runtime's. A bare YYYY-MM-DD is that calendar day, in the runtime's zone or in `timeZone`, which also reads a string with no offset. Other Intl options adjust it; a `dateStyle` or `timeStyle` replaces the defaults. `""` for a string that isn't ISO, `null` or options Intl rejects.

```ts
formatIsoToReadableDate(isoString: string | null | undefined, options?: FormatIsoToReadableDateOptions): string
```

Its options, `FormatIsoToReadableDateOptions`:

| Option   | Type                | Description                                                                   |
| -------- | ------------------- | ----------------------------------------------------------------------------- |
| `locale` | `string` (optional) | A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. |

It also accepts every option of [`Intl.DateTimeFormatOptions`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat#options), passed to Intl.

Example:

```ts
formatIsoToReadableDate("2024-01-15", { locale: "en-US" }); // "January 15, 2024"
```

### `formatIsoToReadableDateTime`

An ISO string as a localized date and time — "January 15, 2024 at 10:30 AM" in en-US. `locale` defaults to the runtime's. Shown in the runtime's local time zone, or in `timeZone` when given; a string with no offset is wall time in that same zone. `""` for a string that isn't ISO, `null` or an unknown zone.

```ts
formatIsoToReadableDateTime(isoString: string | null | undefined, options?: FormatIsoToReadableDateTimeOptions): string
```

Its options, `FormatIsoToReadableDateTimeOptions`:

| Option     | Type                | Description                                                                                                                   |
| ---------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `locale`   | `string` (optional) | A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one.                                                 |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. A string with no offset is read as wall time there. |

Example:

```ts
formatIsoToReadableDateTime("2024-01-15T10:30:00", { locale: "en-US" }); // "January 15, 2024 at 10:30 AM"
```

### `formatIsoToRelative`

An ISO string as localized relative time — "2 hours ago", "in 3 days", "yesterday" — through `formatDateToRelative`, so the two never drift apart. `locale` defaults to the runtime's, which an invalid one falls back to; English where the runtime lacks Intl.RelativeTimeFormat (React Native's Hermes), so install a polyfill there. A bare YYYY-MM-DD counts from local midnight. `""` for a string that isn't ISO or `null`.

```ts
formatIsoToRelative(isoString: string | null | undefined, options?: FormatIsoToRelativeOptions | null): string
```

Its options, `FormatIsoToRelativeOptions`:

| Option   | Type                | Description                                                                   |
| -------- | ------------------- | ----------------------------------------------------------------------------- |
| `locale` | `string` (optional) | A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. |

Example:

```ts
formatIsoToRelative(new Date(Date.now() - 7_200_000).toISOString(), { locale: "en" }); // "2 hours ago"
```

### `formatIsoToRelativeShort`

An ISO string as compact relative time — "5m ago", "in 3d", or "now" within half a second — through `formatDateToRelativeShort`. `locale` defaults to `"en"`; an invalid one falls back to the runtime's, and the output is English where the runtime lacks Intl.RelativeTimeFormat (React Native's Hermes), so install a polyfill there. A bare YYYY-MM-DD counts from local midnight. `""` for a string that isn't ISO or `null`.

```ts
formatIsoToRelativeShort(isoString: string | null | undefined, options?: FormatIsoToRelativeShortOptions | null): string
```

Its options, `FormatIsoToRelativeShortOptions`:

| Option   | Type                | Description                                                                      |
| -------- | ------------------- | -------------------------------------------------------------------------------- |
| `locale` | `string` (optional) | A BCP 47 tag such as "fr". Defaults to "en"; an invalid one gives the runtime's. |

Example:

```ts
formatIsoToRelativeShort(new Date(Date.now() - 300_000).toISOString()); // "5m ago"
```

### `formatIsoToShortDate`

An ISO string as a localized numeric date — "1/15/24" in en-US. `locale` defaults to the runtime's. A bare YYYY-MM-DD is that calendar day; the day is the runtime's local one, or `timeZone`'s when given, which also reads a string with no offset. `""` for a string that isn't ISO, `null` or an unknown zone.

```ts
formatIsoToShortDate(isoString: string | null | undefined, options?: FormatIsoToShortDateOptions): string
```

Its options, `FormatIsoToShortDateOptions`:

| Option     | Type                | Description                                                                                                                   |
| ---------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `locale`   | `string` (optional) | A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one.                                                 |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. A string with no offset is read as wall time there. |

Example:

```ts
formatIsoToShortDate("2024-01-15", { locale: "en-US" }); // "1/15/24"
```

### `formatMillisToIsoDate`

The calendar date of a millis timestamp as YYYY-MM-DD — in the runtime's local time zone, or in `timeZone` when given; never the UTC date by accident. `""` for `null`, `NaN`, millis beyond a Date's range or an unknown zone.

```ts
formatMillisToIsoDate(millis: number | null | undefined, options?: FormatMillisToIsoDateOptions): string
```

Its options, `FormatMillisToIsoDateOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
formatMillisToIsoDate(Date.UTC(2026, 2, 8, 23, 30), { timeZone: "Africa/Lagos" }); // "2026-03-09"
```

### `formatMillisToReadableDate`

A millis timestamp as a localized long date — "January 15, 2024" in en-US. `locale` defaults to the runtime's, and the day is the runtime's local one unless `timeZone` is set. Other Intl options adjust it; a `dateStyle` or `timeStyle` replaces the defaults. `""` for `null`, `NaN`, out-of-range millis or options Intl rejects.

```ts
formatMillisToReadableDate(millis: number | null | undefined, options?: FormatMillisToReadableDateOptions): string
```

Its options, `FormatMillisToReadableDateOptions`:

| Option   | Type                | Description                                                                   |
| -------- | ------------------- | ----------------------------------------------------------------------------- |
| `locale` | `string` (optional) | A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. |

It also accepts every option of [`Intl.DateTimeFormatOptions`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat#options), passed to Intl.

Example:

```ts
formatMillisToReadableDate(1705320000000, { locale: "en-US", timeZone: "UTC" }); // "January 15, 2024"
```

### `formatMillisToReadableDateTime`

A millis timestamp as a localized date and time — "January 15, 2024 at 3:30 PM" in en-US. `locale` defaults to the runtime's. Shown in the runtime's local time zone, or in `timeZone` when given. `""` for `null`, `NaN`, millis beyond a Date's range or an unknown zone.

```ts
formatMillisToReadableDateTime(millis: number | null | undefined, options?: FormatMillisToReadableDateTimeOptions): string
```

Its options, `FormatMillisToReadableDateTimeOptions`:

| Option     | Type                | Description                                                                   |
| ---------- | ------------------- | ----------------------------------------------------------------------------- |
| `locale`   | `string` (optional) | A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone.     |

Example:

```ts
formatMillisToReadableDateTime(1705332600000, { locale: "en-US", timeZone: "UTC" }); // "January 15, 2024 at 3:30 PM"
```

### `formatMillisToRelative`

A millis timestamp as localized relative time — "2 hours ago", "in 3 days". `locale` defaults to the runtime's, which an invalid one falls back to. English where the runtime lacks Intl.RelativeTimeFormat (React Native's Hermes); install a polyfill there. `""` for `null`, `NaN` or millis beyond a Date's range.

```ts
formatMillisToRelative(millis: number | null | undefined, options?: FormatMillisToRelativeOptions | null): string
```

Its options, `FormatMillisToRelativeOptions`:

| Option   | Type                | Description                                                                   |
| -------- | ------------------- | ----------------------------------------------------------------------------- |
| `locale` | `string` (optional) | A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. |

Example:

```ts
formatMillisToRelative(Date.now() - 7_200_000, { locale: "en" }); // "2 hours ago"
```

### `formatMillisToRelativeShort`

A millis timestamp as compact relative time — "5m ago", "in 3d", or "now" within half a second — through `formatDateToRelativeShort`. `locale` defaults to `"en"`; an invalid one falls back to the runtime's, and the output is English where the runtime lacks Intl.RelativeTimeFormat (React Native's Hermes), so install a polyfill there. `""` for `null`, `NaN` or millis beyond a Date's range.

```ts
formatMillisToRelativeShort(millis: number | null | undefined, options?: FormatMillisToRelativeShortOptions | null): string
```

Its options, `FormatMillisToRelativeShortOptions`:

| Option   | Type                | Description                                                                      |
| -------- | ------------------- | -------------------------------------------------------------------------------- |
| `locale` | `string` (optional) | A BCP 47 tag such as "fr". Defaults to "en"; an invalid one gives the runtime's. |

Example:

```ts
formatMillisToRelativeShort(Date.now() - 300_000); // "5m ago"
```

### `formatMillisToShortDate`

A millis timestamp as a localized numeric date — "1/15/24" in en-US. `locale` defaults to the runtime's, and the day is the runtime's local one unless you pass `timeZone`. `""` for `null`, `NaN`, millis beyond a Date's range or an unknown zone.

```ts
formatMillisToShortDate(millis: number | null | undefined, options?: FormatMillisToShortDateOptions): string
```

Its options, `FormatMillisToShortDateOptions`:

| Option     | Type                | Description                                                                   |
| ---------- | ------------------- | ----------------------------------------------------------------------------- |
| `locale`   | `string` (optional) | A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone.     |

Example:

```ts
formatMillisToShortDate(1705320000000, { locale: "en-US", timeZone: "UTC" }); // "1/15/24"
```

### `getCurrentDate`

Now, as a new Date — completes the trio with `getCurrentIsoString` and `getCurrentMillis`, so code written against this package stays in one vocabulary.

```ts
getCurrentDate(): Date
```

Example:

```ts
getCurrentDate().toISOString(); // "2026-12-07T10:30:00.000Z"
```

### `getCurrentIsoString`

Now, as a full ISO 8601 string in UTC.

```ts
getCurrentIsoString(): string
```

Example:

```ts
getCurrentIsoString(); // "2026-12-07T10:30:00.000Z"
```

### `getCurrentMillis`

Now, as milliseconds since the Unix epoch.

```ts
getCurrentMillis(): number
```

Example:

```ts
getCurrentMillis(); // 1796639400000
```

### `getCurrentUnixSeconds`

Now, as whole seconds since the Unix epoch, rounded down: the form JWT claims and most web APIs use.

```ts
getCurrentUnixSeconds(): number
```

Example:

```ts
getCurrentUnixSeconds(); // 1796639400
```

### `getCurrentYear`

The current full year, evaluated when called — never cache it in a module-level constant, which goes stale in any process that crosses New Year.

```ts
getCurrentYear(): number
```

Example:

```ts
getCurrentYear(); // 2026
```

### `getDaysBetweenDates`

Whole local calendar days between two dates, always positive. Counts day boundaries crossed, so Jan 1 23:00 to Jan 2 01:00 is 1 day, and a 23- or 25-hour DST day is still one. `NaN` when either is an Invalid Date or `null`.

```ts
getDaysBetweenDates(dateA: Date | null | undefined, dateB: Date | null | undefined): number
```

Example:

```ts
getDaysBetweenDates(new Date(2024, 0, 1), new Date(2024, 0, 15)); // 14
```

### `getDaysBetweenIsoDates`

Whole local calendar days between two ISO strings, always positive; a bare YYYY-MM-DD is that calendar day, and the time of day never adds a partial day. `NaN` when either isn't ISO or is `null`.

```ts
getDaysBetweenIsoDates(isoA: string | null | undefined, isoB: string | null | undefined): number
```

Example:

```ts
getDaysBetweenIsoDates("2024-01-15", "2024-01-20"); // 5
```

### `getEndOfDay`

A new Date at the end (23:59:59.999) of the local calendar day holding `date`. Invalid Date for an Invalid Date or `null`.

```ts
getEndOfDay(date: Date | null | undefined): Date
```

Example:

```ts
getEndOfDay(new Date(2024, 0, 15, 15, 30))
  .toString()
  .slice(0, 24); // "Mon Jan 15 2024 23:59:59"
```

### `getEndOfDayMillis`

The last instant (23:59:59.999) of the calendar day holding a millis timestamp, in the runtime's local time zone or in `timeZone` when given. `NaN` for `null`, an invalid timestamp or an unknown zone.

```ts
getEndOfDayMillis(millis: number | null | undefined, options?: GetEndOfDayMillisOptions): number
```

Its options, `GetEndOfDayMillisOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
getEndOfDayMillis(1705332600000, { timeZone: "UTC" }); // 1705363199999
```

### `getEndOfMonth`

A new Date at the end (the last day, 23:59:59.999) of the local calendar month holding `date`. Invalid Date for an Invalid Date or `null`.

```ts
getEndOfMonth(date: Date | null | undefined): Date
```

Example:

```ts
getEndOfMonth(new Date(2024, 1, 15)).toDateString(); // "Thu Feb 29 2024"
```

### `getEndOfMonthMillis`

The last instant (23:59:59.999 on the last day) of the month holding a millis timestamp, in the runtime's local time zone or in `timeZone` when given. `NaN` for `null`, an invalid timestamp or an unknown zone.

```ts
getEndOfMonthMillis(millis: number | null | undefined, options?: GetEndOfMonthMillisOptions): number
```

Its options, `GetEndOfMonthMillisOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
getEndOfMonthMillis(1705276800000, { timeZone: "UTC" }); // 1706745599999
```

### `getEndOfTodayMillis`

The last instant (23:59:59.999) of today in the runtime's local time zone, or in `timeZone` when given — a server usually runs in UTC. `NaN` for an unknown zone.

```ts
getEndOfTodayMillis(options?: GetEndOfTodayMillisOptions): number
```

Its options, `GetEndOfTodayMillisOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
new Date(getEndOfTodayMillis({ timeZone: "UTC" })).toISOString().slice(11); // "23:59:59.999Z"
```

### `getMillisDifference`

The absolute difference between two millis timestamps in whole `unit`s (default `"milliseconds"`), floored, so 36 hours is 1 day. A day is exactly 24 hours here; for calendar days use `getDaysBetweenDates`. `NaN` when either is `null` or `NaN`.

```ts
getMillisDifference(startMillis: number | null | undefined, endMillis: number | null | undefined, options?: GetMillisDifferenceOptions): number
```

Its options, `GetMillisDifferenceOptions`:

| Option | Type                                                                       | Description                                                                   |
| ------ | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `unit` | `"milliseconds" \| "seconds" \| "minutes" \| "hours" \| "days"` (optional) | Defaults to "milliseconds". Floors to whole units; a day is exactly 24 hours. |

Example:

```ts
getMillisDifference(1705276800000, 1705708800000, { unit: "days" }); // 5
```

### `getMillisSinceDate`

Milliseconds from a date until now, or 0 while it is still ahead. `NaN` for an Invalid Date or `null`.

```ts
getMillisSinceDate(date: Date | null | undefined): number
```

Example:

```ts
getMillisSinceDate(new Date(Date.now() - 90_000)); // 90000
```

### `getMillisSinceIsoDate`

Milliseconds from an ISO string until now, or 0 while it is still ahead. A bare YYYY-MM-DD means local midnight. `NaN` for a string that isn't ISO or `null`.

```ts
getMillisSinceIsoDate(isoString: string | null | undefined): number
```

Example:

```ts
getMillisSinceIsoDate(new Date(Date.now() - 90_000).toISOString()); // 90000
```

### `getMillisSinceMillis`

Milliseconds from a millis timestamp until now, or 0 while it is still ahead. `NaN` for `null`, `NaN` or millis beyond a Date's range.

```ts
getMillisSinceMillis(millis: number | null | undefined): number
```

Example:

```ts
getMillisSinceMillis(Date.now() - 90_000); // 90000
```

### `getMillisUntilDate`

Milliseconds from now until a date, or 0 once it has passed. `NaN` for an Invalid Date or `null`.

```ts
getMillisUntilDate(date: Date | null | undefined): number
```

Example:

```ts
getMillisUntilDate(new Date(Date.now() + 90_000)); // 90000
```

### `getMillisUntilIsoDate`

Milliseconds from now until an ISO string, or 0 once it has passed. A bare YYYY-MM-DD means local midnight. `NaN` for a string that isn't ISO or `null`.

```ts
getMillisUntilIsoDate(isoString: string | null | undefined): number
```

Example:

```ts
getMillisUntilIsoDate(new Date(Date.now() + 90_000).toISOString()); // 90000
```

### `getMillisUntilMillis`

Milliseconds from now until a millis timestamp, or 0 once it has passed. `NaN` for `null`, `NaN` or millis beyond a Date's range.

```ts
getMillisUntilMillis(millis: number | null | undefined): number
```

Example:

```ts
getMillisUntilMillis(Date.now() + 90_000); // 90000
```

### `getNextWeekdayDate`

The next date falling on a weekday (0 = Sunday … 6 = Saturday), on or after `from` (now by default), keeping `from`'s time of day. Pass 5 for the coming Friday. Invalid Date for a weekday that isn't a whole number from 0 to 6, or a `null` or invalid `from`.

```ts
getNextWeekdayDate(weekday: number, from: Date | null = new Date()): Date
```

Example:

```ts
getNextWeekdayDate(5, new Date(2024, 0, 15)).toDateString(); // "Fri Jan 19 2024"
```

### `getSecondsSinceDate`

Whole seconds from a date until now, or 0 while it is still ahead. Rounds down, so a second counts only once it is complete. `NaN` for an Invalid Date or `null`.

```ts
getSecondsSinceDate(date: Date | null | undefined): number
```

Example:

```ts
getSecondsSinceDate(new Date(Date.now() - 90_000)); // 90
```

### `getSecondsSinceIsoDate`

Whole seconds from an ISO string until now, or 0 while it is still ahead. Rounds down, so a second counts only once it is complete. A bare YYYY-MM-DD means local midnight. `NaN` for a string that isn't ISO or `null`.

```ts
getSecondsSinceIsoDate(isoString: string | null | undefined): number
```

Example:

```ts
getSecondsSinceIsoDate(new Date(Date.now() - 90_000).toISOString()); // 90
```

### `getSecondsSinceMillis`

Whole seconds from a millis timestamp until now, or 0 while it is still ahead. Rounds down, so a second counts only once it is complete. `NaN` for `null`, `NaN` or millis beyond a Date's range.

```ts
getSecondsSinceMillis(millis: number | null | undefined): number
```

Example:

```ts
getSecondsSinceMillis(Date.now() - 90_000); // 90
```

### `getSecondsUntilDate`

Whole seconds from now until a date, or 0 once it has passed. Rounds up, so it reaches 0 only when the moment arrives. `NaN` for an Invalid Date or `null`.

```ts
getSecondsUntilDate(date: Date | null | undefined): number
```

Example:

```ts
getSecondsUntilDate(new Date(Date.now() + 90_000)); // 90
```

### `getSecondsUntilIsoDate`

Whole seconds from now until an ISO string, or 0 once it has passed. Rounds up, so it reaches 0 only when the moment arrives. A bare YYYY-MM-DD means local midnight. `NaN` for a string that isn't ISO or `null`.

```ts
getSecondsUntilIsoDate(isoString: string | null | undefined): number
```

Example:

```ts
getSecondsUntilIsoDate(new Date(Date.now() + 90_000).toISOString()); // 90
```

### `getSecondsUntilMillis`

Whole seconds from now until a millis timestamp, or 0 once it has passed. Rounds up, so it reaches 0 only when the moment arrives. `NaN` for `null`, `NaN` or millis beyond a Date's range.

```ts
getSecondsUntilMillis(millis: number | null | undefined): number
```

Example:

```ts
getSecondsUntilMillis(Date.now() + 90_000); // 90
```

### `getStartOfDay`

A new Date at the start (00:00:00.000) of the local calendar day holding `date`. Invalid Date for an Invalid Date or `null`.

```ts
getStartOfDay(date: Date | null | undefined): Date
```

Example:

```ts
getStartOfDay(new Date(2024, 0, 15, 15, 30))
  .toString()
  .slice(0, 24); // "Mon Jan 15 2024 00:00:00"
```

### `getStartOfDayMillis`

The first instant (00:00:00.000) of the calendar day holding a millis timestamp, in the runtime's local time zone or in `timeZone` when given. `NaN` for `null`, an invalid timestamp or an unknown zone.

```ts
getStartOfDayMillis(millis: number | null | undefined, options?: GetStartOfDayMillisOptions): number
```

Its options, `GetStartOfDayMillisOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
getStartOfDayMillis(1705332600000, { timeZone: "UTC" }); // 1705276800000
```

### `getStartOfMonth`

A new Date at the start (the 1st, 00:00:00.000) of the local calendar month holding `date`. Invalid Date for an Invalid Date or `null`.

```ts
getStartOfMonth(date: Date | null | undefined): Date
```

Example:

```ts
getStartOfMonth(new Date(2024, 0, 15)).toDateString(); // "Mon Jan 01 2024"
```

### `getStartOfMonthMillis`

The first instant of the month holding a millis timestamp, in the runtime's local time zone or in `timeZone` when given, so a server and a browser agree. `NaN` for `null`, an invalid timestamp or an unknown zone.

```ts
getStartOfMonthMillis(millis: number | null | undefined, options?: GetStartOfMonthMillisOptions): number
```

Its options, `GetStartOfMonthMillisOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
getStartOfMonthMillis(1705276800000, { timeZone: "UTC" }); // 1704067200000
```

### `getStartOfTodayMillis`

The first instant of today in the runtime's local time zone, or in `timeZone` when given — a server usually runs in UTC. `NaN` for an unknown zone.

```ts
getStartOfTodayMillis(options?: GetStartOfTodayMillisOptions): number
```

Its options, `GetStartOfTodayMillisOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
new Date(getStartOfTodayMillis({ timeZone: "UTC" })).toISOString().slice(11); // "00:00:00.000Z"
```

### `getTimeZoneOffsetInMinutes`

How far an IANA time zone's wall clock is ahead of UTC at an instant, in minutes: `60` for Africa/Lagos, `-300` for America/New_York in winter and `-240` in summer. Read from the runtime's Intl time-zone data, so DST and historical rule changes are included. `null` for an invalid date, `null` or an unknown zone. Offsets before ~1900 can be fractional, because zones then ran on local mean time.

```ts
getTimeZoneOffsetInMinutes(date: Date | null | undefined, timeZone: string): number | null
```

Example:

```ts
getTimeZoneOffsetInMinutes(new Date("2026-01-15T12:00:00Z"), "America/New_York"); // -300
```

### `getTodayIsoDate`

Today's calendar date as YYYY-MM-DD in the runtime's local time zone, or in `timeZone` when given — never the UTC date, which is a different day for part of every evening or morning. `""` for an unknown zone.

```ts
getTodayIsoDate(options?: GetTodayIsoDateOptions): string
```

Its options, `GetTodayIsoDateOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
getTodayIsoDate({ timeZone: "Africa/Lagos" }); // "2026-12-07"
```

### `isDateInFuture`

Checks whether a date is strictly in the future; `false` for an Invalid Date or `null`.

```ts
isDateInFuture(date: Date | null | undefined): boolean
```

Example:

```ts
isDateInFuture(new Date("2030-01-01T00:00:00Z")); // true
```

### `isDateInPast`

Checks whether a date is strictly in the past; `false` for an Invalid Date or `null`.

```ts
isDateInPast(date: Date | null | undefined): boolean
```

Example:

```ts
isDateInPast(new Date("2020-01-01T00:00:00Z")); // true
```

### `isDateToday`

Checks whether a date falls on today's calendar day in the runtime's local time zone, or in `timeZone` when given, so a server and a browser agree. `false` for an invalid date, `null` or an unknown zone.

```ts
isDateToday(date: Date | null | undefined, options?: IsDateTodayOptions): boolean
```

Its options, `IsDateTodayOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
isDateToday(new Date()); // true
```

### `isIsoDateAfter`

Checks whether one ISO string is strictly after another; a bare YYYY-MM-DD means local midnight. `false` when either isn't ISO or is `null`.

```ts
isIsoDateAfter(isoA: string | null | undefined, isoB: string | null | undefined): boolean
```

Example:

```ts
isIsoDateAfter("2024-01-16", "2024-01-15"); // true
```

### `isIsoDateBefore`

Checks whether one ISO string is strictly before another; a bare YYYY-MM-DD means local midnight. `false` when either isn't ISO or is `null`.

```ts
isIsoDateBefore(isoA: string | null | undefined, isoB: string | null | undefined): boolean
```

Example:

```ts
isIsoDateBefore("2024-01-15", "2024-01-16"); // true
```

### `isIsoDateInFuture`

Checks whether an ISO string is strictly after now; a bare YYYY-MM-DD means local midnight. `false` for a string that isn't ISO or `null`.

```ts
isIsoDateInFuture(isoString: string | null | undefined): boolean
```

Example:

```ts
isIsoDateInFuture("2030-01-15T00:00:00.000Z"); // true
```

### `isIsoDateInPast`

Checks whether an ISO string is strictly before now; a bare YYYY-MM-DD means local midnight. `false` for a string that isn't ISO or `null`.

```ts
isIsoDateInPast(isoString: string | null | undefined): boolean
```

Example:

```ts
isIsoDateInPast("2020-01-15T00:00:00.000Z"); // true
```

### `isIsoDateToday`

Checks whether an ISO string falls on today's calendar day in the runtime's local time zone, or in `timeZone` when given (a string with no offset is then read there too). A bare YYYY-MM-DD is that calendar day. `false` for a string that isn't ISO, `null` or an unknown zone.

```ts
isIsoDateToday(isoString: string | null | undefined, options?: IsIsoDateTodayOptions): boolean
```

Its options, `IsIsoDateTodayOptions`:

| Option     | Type                | Description                                                                                                                   |
| ---------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. A string with no offset is read as wall time there. |

Example:

```ts
isIsoDateToday(getTodayIsoDate()); // true
```

### `isMillisInFuture`

Checks whether a millis timestamp is strictly in the future; `false` for `null`, `NaN` or millis beyond a Date's range.

```ts
isMillisInFuture(millis: number | null | undefined): boolean
```

Example:

```ts
isMillisInFuture(Date.UTC(2030, 0, 1)); // true
```

### `isMillisInPast`

Checks whether a millis timestamp is strictly in the past; `false` for `null`, `NaN` or millis beyond a Date's range.

```ts
isMillisInPast(millis: number | null | undefined): boolean
```

Example:

```ts
isMillisInPast(Date.UTC(2020, 0, 1)); // true
```

### `isMillisToday`

Checks whether a millis timestamp falls on today's calendar day in the runtime's local time zone, or in `timeZone` when given. `false` for `NaN`, `null` or an unknown zone.

```ts
isMillisToday(millis: number | null | undefined, options?: IsMillisTodayOptions): boolean
```

Its options, `IsMillisTodayOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
isMillisToday(Date.now(), { timeZone: "Africa/Lagos" }); // true
```

### `isUnixSecondsInFuture`

Checks whether a Unix seconds timestamp is strictly in the future; `false` for `null`, `NaN` or seconds beyond a Date's range.

```ts
isUnixSecondsInFuture(unixSeconds: number | null | undefined): boolean
```

Example:

```ts
isUnixSecondsInFuture(Date.UTC(2030, 0, 1) / 1000); // true
```

### `isUnixSecondsInPast`

Checks whether a Unix seconds timestamp is strictly in the past; `false` for `null`, `NaN` or seconds beyond a Date's range.

```ts
isUnixSecondsInPast(unixSeconds: number | null | undefined): boolean
```

Example:

```ts
isUnixSecondsInPast(Date.UTC(2020, 0, 1) / 1000); // true
```

### `isUnixSecondsToday`

Checks whether a Unix seconds timestamp falls on today's calendar day in the runtime's local time zone, or in `timeZone` when given. `false` for `NaN`, `null` or an unknown zone.

```ts
isUnixSecondsToday(unixSeconds: number | null | undefined, options?: IsUnixSecondsTodayOptions): boolean
```

Its options, `IsUnixSecondsTodayOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
isUnixSecondsToday(Date.now() / 1000, { timeZone: "Africa/Lagos" }); // true
```

### `isValidDate`

Checks for a Date holding a real instant — `false` for an Invalid Date, `null` and anything that isn't a Date. Narrows to the branded `ValidDate`, so a `Date` that fails the check stays a `Date` rather than becoming `never`.

```ts
isValidDate(date: unknown): date is ValidDate
```

Example:

```ts
isValidDate(new Date("invalid")); // false
```

### `isValidIsoDate`

Checks for a real calendar date written as YYYY-MM-DD, rejecting impossible ones like 2024-02-31, date-times and `null`.

```ts
isValidIsoDate(str: string | null | undefined): boolean
```

Example:

```ts
isValidIsoDate("2024-02-29"); // true
```

### `isValidIsoDateTime`

Checks for a real ISO 8601 date-time — any ISO date, a "T" and a time, with an optional Z or offset. It rejects bare dates (that is `isValidIsoDate`'s check), a space instead of the T, other date formats such as "Thu Jan 15 2024", impossible dates like 2024-02-31, and `null`.

```ts
isValidIsoDateTime(str: string | null | undefined): boolean
```

Example:

```ts
isValidIsoDateTime("2024-01-15T10:30:00.000Z"); // true
```

### `isValidMillis`

Checks for a millis timestamp a Date can hold — a finite number within ±8.64e15, so times before 1970 count. Narrows to the branded `ValidMillis`, so a `number` that fails the check stays a `number` rather than becoming `never`.

```ts
isValidMillis(value: unknown): value is ValidMillis
```

Example:

```ts
isValidMillis(1705276800000); // true
```

### `isValidUnixSeconds`

Checks for a Unix seconds timestamp a Date can hold — a finite number within ±8.64e12, so fractions and times before 1970 count. Today's millis fit that range too, so it can't tell you a value was passed in the wrong unit. Narrows to the branded `ValidUnixSeconds`, so a `number` that fails the check stays a `number` rather than becoming `never`.

```ts
isValidUnixSeconds(value: unknown): value is ValidUnixSeconds
```

Example:

```ts
isValidUnixSeconds(1705276800); // true
```

### `parseDateTimeLocal`

Reads a `datetime-local` value ("2026-03-08T14:30") as wall-clock time in an IANA `timeZone` and returns that instant. `null` for a malformed or impossible value, an unknown zone, or a time a DST jump skips. A time a DST fall-back repeats is ambiguous: `null` by default, or pass `ambiguous: "earlier"` or `"later"` to pick one.

```ts
parseDateTimeLocal(value: string | null | undefined, options: ParseDateTimeLocalOptions): Date | null
```

Its options, `ParseDateTimeLocalOptions`:

| Option      | Type                                          | Description                                                                    |
| ----------- | --------------------------------------------- | ------------------------------------------------------------------------------ |
| `timeZone`  | `string`                                      | An IANA zone such as "Africa/Lagos"; the value is wall-clock time there.       |
| `ambiguous` | `"earlier" \| "later" \| "reject"` (optional) | Picks the instant for a time DST repeats; the default "reject" returns `null`. |

Example:

```ts
parseDateTimeLocal("2026-03-08T14:30", { timeZone: "Africa/Lagos" })?.toISOString(); // "2026-03-08T13:30:00.000Z"
```

### `subtractDaysFromDate`

Subtracts calendar days from a Date on the runtime's local calendar, keeping the time of day across DST; a fraction then subtracts that share of 24 hours. Invalid Date for `null`.

```ts
subtractDaysFromDate(date: Date | null | undefined, days: number): Date
```

Example:

```ts
subtractDaysFromDate(new Date(2024, 0, 15), 5).toDateString(); // "Wed Jan 10 2024"
```

### `subtractDaysFromIsoDate`

Subtracts calendar days from an ISO string, keeping the time of day; a fraction then subtracts that share of 24 hours. Uses the runtime's local time zone, or `timeZone`'s wall clock when given (a string with no offset is then read there too). `""` for a string that isn't ISO, `null` or an unknown zone.

```ts
subtractDaysFromIsoDate(isoString: string | null | undefined, days: number, options?: SubtractDaysFromIsoDateOptions): string
```

Its options, `SubtractDaysFromIsoDateOptions`:

| Option     | Type                | Description                                                                                                                   |
| ---------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. A string with no offset is read as wall time there. |

Example:

```ts
subtractDaysFromIsoDate("2024-01-15T12:00:00.000Z", 5); // "2024-01-10T12:00:00.000Z"
```

### `subtractDaysFromMillis`

Subtracts days from a millis timestamp. Without `timeZone` a day is exactly 24 hours; with one it subtracts calendar days on that zone's wall clock, keeping the time of day. Either way a fraction subtracts that share of 24 hours. `NaN` for `null` or an unknown zone.

```ts
subtractDaysFromMillis(millis: number | null | undefined, days: number, options?: SubtractDaysFromMillisOptions): number
```

Its options, `SubtractDaysFromMillisOptions`:

| Option     | Type                | Description                                                                     |
| ---------- | ------------------- | ------------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | Counts calendar days in this IANA zone; without one, a day is exactly 24 hours. |

Example:

```ts
subtractDaysFromMillis(Date.UTC(2024, 0, 15), 5); // 1704844800000
```

### `subtractHoursFromDate`

Subtracts exact hours from a Date, so the result is right across a DST change. Invalid Date for `null`.

```ts
subtractHoursFromDate(date: Date | null | undefined, hours: number): Date
```

Example:

```ts
subtractHoursFromDate(new Date("2024-01-15T10:00:00Z"), 2).toISOString(); // "2024-01-15T08:00:00.000Z"
```

### `subtractHoursFromIsoDate`

Subtracts exact hours from an ISO string and returns a full ISO string, so the result is right across a DST change; `""` for a string that isn't ISO or `null`.

```ts
subtractHoursFromIsoDate(isoString: string | null | undefined, hours: number): string
```

Example:

```ts
subtractHoursFromIsoDate("2024-01-15T10:00:00.000Z", 2); // "2024-01-15T08:00:00.000Z"
```

### `subtractHoursFromMillis`

Subtracts exact hours from a millis timestamp. `NaN` for `null`.

```ts
subtractHoursFromMillis(millis: number | null | undefined, hours: number): number
```

Example:

```ts
subtractHoursFromMillis(Date.UTC(2024, 0, 15, 10), 2); // 1705305600000
```

### `subtractMinutesFromDate`

Subtracts exact minutes from a Date, so the result is right across a DST change. Invalid Date for `null`.

```ts
subtractMinutesFromDate(date: Date | null | undefined, minutes: number): Date
```

Example:

```ts
subtractMinutesFromDate(new Date("2024-01-15T10:30:00Z"), 20).toISOString(); // "2024-01-15T10:10:00.000Z"
```

### `subtractMinutesFromIsoDate`

Subtracts exact minutes from an ISO string and returns a full ISO string, so the result is right across a DST change; `""` for a string that isn't ISO or `null`.

```ts
subtractMinutesFromIsoDate(isoString: string | null | undefined, minutes: number): string
```

Example:

```ts
subtractMinutesFromIsoDate("2024-01-15T10:30:00.000Z", 20); // "2024-01-15T10:10:00.000Z"
```

### `subtractMinutesFromMillis`

Subtracts exact minutes from a millis timestamp. `NaN` for `null`.

```ts
subtractMinutesFromMillis(millis: number | null | undefined, minutes: number): number
```

Example:

```ts
subtractMinutesFromMillis(Date.UTC(2024, 0, 15, 10, 30), 20); // 1705313400000
```

### `subtractMonthsFromDate`

Subtracts calendar months from a Date, clamping to the last day when the target month is shorter. Uses the runtime's local time zone; Invalid Date for `null`.

```ts
subtractMonthsFromDate(date: Date | null | undefined, months: number): Date
```

Example:

```ts
subtractMonthsFromDate(new Date(2024, 2, 31), 1).toDateString(); // "Thu Feb 29 2024"
```

### `subtractMonthsFromIsoDate`

Subtracts calendar months from an ISO string, clamping to the target month's last day (Mar 31 − 1 month is Feb 29). Uses the runtime's local time zone, so a UTC server and a New York browser can disagree; a `timeZone` gives one answer everywhere and reads a string with no offset there, with the same DST rule as `addMonthsToIsoDate`. `""` for a string that isn't ISO, `null` or an unknown zone.

```ts
subtractMonthsFromIsoDate(isoString: string | null | undefined, months: number, options?: SubtractMonthsFromIsoDateOptions): string
```

Its options, `SubtractMonthsFromIsoDateOptions`:

| Option     | Type                | Description                                                                                                                   |
| ---------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. A string with no offset is read as wall time there. |

Example:

```ts
subtractMonthsFromIsoDate("2024-03-31T12:00:00.000Z", 1, { timeZone: "UTC" }); // "2024-02-29T12:00:00.000Z"
```

### `subtractMonthsFromMillis`

Subtracts calendar months from a millis timestamp, clamping to the target month's last day (Mar 31 − 1 month is Feb 29). Without `timeZone` it uses the runtime's local calendar, so a UTC server and a New York browser can disagree; a `timeZone` gives one answer everywhere, moving a DST-skipped wall time forward by the gap and taking the earlier of a repeated one. `NaN` for `null`, an invalid timestamp or an unknown zone.

```ts
subtractMonthsFromMillis(millis: number | null | undefined, months: number, options?: SubtractMonthsFromMillisOptions): number
```

Its options, `SubtractMonthsFromMillisOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
subtractMonthsFromMillis(Date.UTC(2024, 2, 31, 12), 1, { timeZone: "UTC" }); // 1709208000000
```

### `subtractYearsFromDate`

Subtracts calendar years from a Date, clamping Feb 29 to Feb 28 in a non-leap target year. Uses the runtime's local time zone; Invalid Date for `null`.

```ts
subtractYearsFromDate(date: Date | null | undefined, years: number): Date
```

Example:

```ts
subtractYearsFromDate(new Date(2024, 1, 29), 1).toDateString(); // "Tue Feb 28 2023"
```

### `subtractYearsFromIsoDate`

Subtracts calendar years from an ISO string, clamping Feb 29 to Feb 28 in a non-leap target year. Uses the runtime's local time zone, so a UTC server and a New York browser can disagree; a `timeZone` gives one answer everywhere and reads a string with no offset there, with the same DST rule as `addYearsToIsoDate`. `""` for a string that isn't ISO, `null` or an unknown zone.

```ts
subtractYearsFromIsoDate(isoString: string | null | undefined, years: number, options?: SubtractYearsFromIsoDateOptions): string
```

Its options, `SubtractYearsFromIsoDateOptions`:

| Option     | Type                | Description                                                                                                                   |
| ---------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. A string with no offset is read as wall time there. |

Example:

```ts
subtractYearsFromIsoDate("2024-02-29T12:00:00.000Z", 1, { timeZone: "UTC" }); // "2023-02-28T12:00:00.000Z"
```

### `subtractYearsFromMillis`

Subtracts calendar years from a millis timestamp, clamping Feb 29 to Feb 28 in a non-leap target year. Without `timeZone` it uses the runtime's local calendar, so a UTC server and a New York browser can disagree; a `timeZone` gives one answer everywhere, moving a DST-skipped wall time forward by the gap and taking the earlier of a repeated one. `NaN` for `null`, an invalid timestamp or an unknown zone.

```ts
subtractYearsFromMillis(millis: number | null | undefined, years: number, options?: SubtractYearsFromMillisOptions): number
```

Its options, `SubtractYearsFromMillisOptions`:

| Option     | Type                | Description                                                               |
| ---------- | ------------------- | ------------------------------------------------------------------------- |
| `timeZone` | `string` (optional) | An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. |

Example:

```ts
subtractYearsFromMillis(Date.UTC(2024, 1, 29, 12), 1, { timeZone: "UTC" }); // 1677585600000
```

## Constants

### `DAYS_PER_WEEK`

Days in one week.

```ts
const DAYS_PER_WEEK: 7;
```

### `HOURS_PER_DAY`

Hours in one day.

```ts
const HOURS_PER_DAY: 24;
```

### `HOURS_PER_WEEK`

Hours in one week.

```ts
const HOURS_PER_WEEK: number;
```

### `MILLIS_PER_DAY`

Milliseconds in one day.

```ts
const MILLIS_PER_DAY: number;
```

### `MILLIS_PER_HOUR`

Milliseconds in one hour.

```ts
const MILLIS_PER_HOUR: number;
```

### `MILLIS_PER_MINUTE`

Milliseconds in one minute.

```ts
const MILLIS_PER_MINUTE: number;
```

### `MILLIS_PER_SECOND`

Milliseconds in one second.

```ts
const MILLIS_PER_SECOND: 1000;
```

### `MILLIS_PER_WEEK`

Milliseconds in one week.

```ts
const MILLIS_PER_WEEK: number;
```

### `MINUTES_PER_DAY`

Minutes in one day.

```ts
const MINUTES_PER_DAY: number;
```

### `MINUTES_PER_HOUR`

Minutes in one hour.

```ts
const MINUTES_PER_HOUR: 60;
```

### `MINUTES_PER_WEEK`

Minutes in one week.

```ts
const MINUTES_PER_WEEK: number;
```

### `MONTHS_PER_YEAR`

Months in one year.

```ts
const MONTHS_PER_YEAR: 12;
```

### `SECONDS_PER_DAY`

Seconds in one day.

```ts
const SECONDS_PER_DAY: number;
```

### `SECONDS_PER_HOUR`

Seconds in one hour.

```ts
const SECONDS_PER_HOUR: number;
```

### `SECONDS_PER_MINUTE`

Seconds in one minute.

```ts
const SECONDS_PER_MINUTE: 60;
```

### `SECONDS_PER_WEEK`

Seconds in one week.

```ts
const SECONDS_PER_WEEK: number;
```

## Types

### `ValidDate`

```ts
type ValidDate = Date & { readonly __brand: "ValidDate" };
```

### `ValidMillis`

```ts
type ValidMillis = number & { readonly __brand: "ValidMillis" };
```

### `ValidUnixSeconds`

```ts
type ValidUnixSeconds = number & { readonly __brand: "ValidUnixSeconds" };
```
