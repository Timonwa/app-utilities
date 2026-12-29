---
"@timonwa/app-utilities": minor
---

You can now work in Unix seconds, count the time until or since a moment, use named constants for time units, and read an error's code, without writing those helpers yourself. No existing function changes behaviour, so no action is needed to upgrade.

Added:

- Time unit constants beside the `MILLIS_PER_*` ones: `SECONDS_PER_MINUTE`, `SECONDS_PER_HOUR`, `SECONDS_PER_DAY` and `SECONDS_PER_WEEK`; `MINUTES_PER_HOUR`, `MINUTES_PER_DAY` and `MINUTES_PER_WEEK`; `HOURS_PER_DAY` and `HOURS_PER_WEEK`; `DAYS_PER_WEEK`; and `MONTHS_PER_YEAR`. Days per month and per year have no constant, because their length varies; use `addMonthsToDate` and `addYearsToDate` for those.
- `getCurrentUnixSeconds` gives now in whole Unix seconds, the form JWT claims use.
- `convertDateToUnixSeconds`, `convertIsoStringToUnixSeconds` and `convertMillisToUnixSeconds` convert to Unix seconds exactly, keeping milliseconds as a fraction; wrap them in `Math.floor` for an API that takes whole seconds. `convertUnixSecondsToDate`, `convertUnixSecondsToIsoString` and `convertUnixSecondsToMillis` convert back to the same millisecond.
- `isUnixSecondsInFuture`, `isUnixSecondsInPast`, `isUnixSecondsToday` and `isValidUnixSeconds` check a Unix seconds timestamp the way their millis counterparts do.
- `getMillisUntilDate`, `getMillisUntilIsoDate`, `getMillisUntilMillis`, `getSecondsUntilDate`, `getSecondsUntilIsoDate` and `getSecondsUntilMillis` count down to a moment and stop at 0. Seconds round up, so 0 means the moment has arrived.
- `getMillisSinceDate`, `getMillisSinceIsoDate`, `getMillisSinceMillis`, `getSecondsSinceDate`, `getSecondsSinceIsoDate` and `getSecondsSinceMillis` count the time since a moment, and give 0 while it is still ahead. Seconds round down.
- `getErrorCode` reads the `code` of an unknown error, a string (`"auth/user-not-found"`, `"ENOENT"`) or a whole number (gRPC's 6), and `hasErrorCode` checks for one. Neither throws.
