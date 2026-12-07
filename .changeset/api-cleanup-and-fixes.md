---
"@timonwa/app-utilities": minor
---

This release finishes a full review of every helper: it renames exports to one naming grammar, moves functions with more than two parameters to options objects, fixes security issues and wrong results across every module, and requires Node 22. It breaks existing calls, so read "Breaking changes" before upgrading; every change below says what to write instead.

Breaking changes:

- Node 24 or later is required (was 20, which reached end of life in April 2026). Node 22 is still maintained until April 2027, but 24 is supported until April 2028.
- Renamed, with nothing left under the old name:
  - Every date export spelled `ISO` now spells it `Iso`: `addDaysToISODate` → `addDaysToIsoDate`, `formatISOToShortDate` → `formatIsoToShortDate`, `convertDateToISOString` → `convertDateToIsoString`, `getTodayISODate` → `getTodayIsoDate`, `compareISODates` → `compareIsoDates`, and the same for the other 27 `ISO` names (`convertFirestoreTimestampToISOString` → `convertFirestoreTimestampToIsoString` included).
  - `getDaysDifferenceFromISO` → `getDaysBetweenIsoDates`; `isValidISODateString` → `isValidIsoDateTime` (it checks a date-time; `isValidIsoDate` checks a date).
  - `safeRedirectPath` → `getSafeRedirectPath`; `generateTransactionRef` → `generateTransactionReference`.
  - `convertNumberToOrdinal` → `formatNumberAsOrdinal`; `convertTimeTo12Hour` → `formatTimeComponentsTo12Hour`; `getTimeFromDate` → `formatDateToTime`; `getTimeFromFirestoreTimestamp` → `formatFirestoreTimestampToTime`; `convertFirestoreTimestampToDateTimeLocal` → `formatFirestoreTimestampToDateTimeLocal` (they return display strings).
  - `formatMillisToTime` → `formatMillisToClockDuration` and `formatSecondsToTime` → `formatSecondsToClockDuration` (they format a duration as `01:02:03`, not a time of day).
  - `convertCurrencyToMainUnit` → `convertCurrencyFromMinorUnit`; `convertCurrencyToSmallestUnit` → `convertCurrencyToMinorUnit`.
  - Types: `CountryProps` → `Country`, `OgImageArgsProps` → `GetOgImageUrlOptions`, `CompressImageOptionsProps` → `CompressImageOptions`, `HttpErrorLikeProps` → `HttpErrorLike`.
- Options objects instead of extra positional parameters:
  - Arrays and strings: `getArraySortedByKey(rows, "n", { order: "desc", locale })`, `getArrayItemsByKeyValue(rows, { key, value })`, `getArrayItemsBySearchTerm(rows, query, { fields })`, `truncateString(text, 10, { ellipsis })`.
  - Numbers and money: `clampNumber(n, { min, max })`, `isNumberInRange(n, { min, max })`, `mapNumberToRange(n, { fromMin, fromMax, toMin, toMax })`, `calculateNumberPercentage(value, total, { decimals })`, `formatNumberWithLocale(n, { locale, ...intlOptions })`, `formatCurrencyAmountWithoutSymbol(amount, { locale, currency })`, `getUsageLevel(percent, { medium, high, critical })`.
  - Dates and time: `formatDateToReadableDate(date, { locale, timeZone, ...intlOptions })` and the other readable and short formatters for Dates, ISO strings and millis; `getMillisDifference(start, end, { unit })`; `createDateFromComponents({ year, month, day })`; `formatTimeComponentsTo12Hour({ hours, minutes })`; `convertTimeTo24Hour({ hours, minutes, period })`; `isTimeInRange(time, { start, end })`; the Firestore formatters take `{ fallback, timeZone, locale }` instead of a bare fallback string.
  - Validation: `validateStringLength(value, { minLength, maxLength, fieldName })`, `validateNumberRange(value, { min, max, fieldName })`, `validateRequired(value, { fieldName })`, `validateFileType(file, { allowedTypes })`, `validateImageFile(file, { allowedTypes })`, `validateDocumentFile(file, { allowedTypes })`, and `validateFileSize(file, { maxSizeBytes })`, which now takes bytes like `validateVideoFile` (`validateFileSize(file, 5)` becomes `{ maxSizeBytes: 5 * 1024 * 1024 }`).
  - Random: `generateReadableCode({ length, groupSize, separator })`; `sanitizeReadableCodeInput(raw, options)` takes the same options.
  - Browser storage: `getLocalStorageItem(key, { defaultValue, validate })` (was `(key, defaultValue)`), the same for the session and with-expiry getters, and `setLocalStorageItemWithExpiry(key, value, { expiryMillis })` (was a positional milliseconds argument).
- Return types that now match their contract: `extractIdFromSlug`, `extractNameFromSlug`, `extractSocialUsername`, `extractDateFromIsoString` and `extractTimeFromIsoString` return `undefined` instead of `""` when there is nothing to extract; `convertIsoStringToDate` returns `null` instead of an Invalid Date; `parseTimeString` returns `null` instead of guessing zeros; `convertTimeTo24Hour` returns `null` for an impossible time; `getTimeComponents` returns `null` for an invalid date; `isValidDate` and `isValidMillis` narrow to the branded `ValidDate` and `ValidMillis` types, so a value that fails keeps its type instead of becoming `never`.
- Results that change for the better:
  - `getCountryByDialCode` returns the most populous country for a shared dial code (`+1` is the United States, `+44` the United Kingdom); `CountryCode` gains `UM` and `EH`, so a `Record<CountryCode, …>` needs those two keys; country names are current and accented (`"Türkiye"`, `"Iran"`, `"Côte d'Ivoire"`), with old names still found by `getCountryByName`; the list is frozen.
  - `createSlugFromNameAndId` slugifies the name like `createSlugFromString` (`"Straße"` → `"strasse"`) and percent-encodes the id, so existing slugs may change; ids are still read back by `extractIdFromSlug`.
  - Cloudinary: resized, blur and srcset URLs follow the house shape with `f_auto` and `q_auto` as their own steps and no `dpr_auto` (`…/upload/w_768,c_limit,q_auto,f_auto,dpr_auto/v1/a.jpg` is now `…/upload/c_limit,w_768/f_auto/q_auto/v1/a.jpg`), `fetch` URLs are now transformed, and a step is added after an existing chain instead of merged into it. Changed URLs are new derivatives the first time they're requested.
  - `compressImage` keeps PNG and WebP in their format, returns GIF and SVG unchanged unless you pass `type`, honours a requested `type` even when the result is larger, applies EXIF orientation, and returns the original when the browser can't decode the file.
  - Formatters default to the runtime's locale everywhere (the ISO and millis date formatters and `formatNumberWithLocale` used `"en-US"`); pass `locale` for server rendering.
  - `validateUrl` accepts only `http:` and `https:` unless you pass `{ protocols }`; `validatePassword`'s special-character rule accepts any non-letter, non-digit character and counts length in visible characters.

Security:

- `validateEmail`, `stripHtmlTagsFromString`, the case converters and `buildCloudinaryPublicId` no longer stall on long crafted input (a 200,000-character string took seconds to minutes).
- `isTimingSafeEqual` returns `false` when either value is empty or missing, so an unset expected secret no longer lets every request through.
- `validateUrl` rejects `javascript:`, `data:`, `vbscript:` and `file:` URLs by default.
- `maskString` masks a value no longer than `visibleCharacters` in full, so a short CVV or PIN is never shown.
- `getSafeRedirectPath` falls back for paths whose dot segments resolve to another host, such as `/%2e%2e//evil.com`.
- `isCloudinaryUrl` checks the real hostname, so look-alike hosts are rejected.
- On Node 25 and later, the `/browser` storage helpers no longer read or write Node's process-wide storage during server rendering, where one user's data could reach the next request, and they no longer print stored values to the console.

Fixed:

- Currency: HUF, IDR, PKR and 13 other currencies use their ISO 4217 minor units (`convertCurrencyToMinorUnit(1000, "HUF")` is `100000`, was `1000`); rounding is decimal-exact and half away from zero (`1.005` → `1.01`); `parseCurrencyString` returns `null` instead of guessing (`"1,5"`, `"5 apples 3"`) and keeps accounting negatives; formatters return `""` for missing values instead of `"$0.00"` or `"$NaN"`, never show `-0`, and format large and `bigint` amounts exactly.
- Numbers and bytes: `isNumberOdd` and `isNumberEven` require integers; `formatNumberAsOrdinal(-1)` is `"-1st"`; `formatBytes(0.5)` is `"0.50 B"` and `1048575` is `"1.00 MB"`; `parseSizeToBytes` rejects `"1.2.3 MB"` and accepts `KiB`; `parseStringToNumber` rejects hex, binary and octal literals; `roundNumberToNearest(0.3, 0.1)` is `0.3`.
- Dates: a date-only ISO string is that calendar day in every time zone (west of UTC it read as the day before); non-ISO strings and impossible dates are invalid instead of guessed; hour and minute arithmetic is exact across DST; relative times carry to the next unit ("1 minute ago", not "60 seconds ago"); comparators sort invalid values last; `null` no longer reads as 1 January 1970; formatters return `""` instead of throwing or printing `"Invalid Date"`.
- Time and Firestore: `isTimeInRange` handles ranges across midnight; duration formatters return `""` for `NaN` and show negatives with a leading `-`; the 12-hour helpers reject impossible times; `parseFirestoreTimestampToDate` returns `null` for invalid values, accepts ISO date-times with an offset, and copies a Date input.
- Strings and arrays: slugs keep UUID ids whole; `decodeBase64Url` returns `null` for invalid input; `extractSocialUsername` reads Bluesky, mobile and country-subdomain URLs; `truncateString` and `reverseString` keep emoji and accents whole; `isStringPalindrome` works in every script; the case converters split on Unicode case and fold accents; searches ignore accents; `stripHtmlTagsFromString` drops script and style contents and spaces block elements.
- Validation and errors: validators accept `null` and give clear messages; `validateStringLength` counts visible characters; `findFirstErrorMessage` no longer overflows the stack on react-hook-form errors; `getErrorMessage`, `formatError` and `formatAuthError` read REST and OAuth error shapes and never throw; `getErrorRetryAfterSeconds` reads `Headers` and HTTP dates; `getErrorStatusCode` returns only real HTTP statuses.
- Random and crypto: `getRandomNumberBetween` stays in range; the code generators handle any length; `generateUuid` throws a clear error where `crypto.randomUUID` is missing.
- Browser: storage setters return whether the value was saved, `undefined` removes the key, `null` keys count as missing, the expiry helpers reject malformed entries, and the availability checks no longer delete a key of yours.

Added:

- `{ timeZone }` on day arithmetic, the today checks, the start/end millis helpers, `getTodayIsoDate`, `formatDateToTime` and the date and Firestore formatters, so a server and a browser agree.
- A `messages` option on every validator, with the English defaults exported as `DEFAULT_*_MESSAGES`.
- `buildCloudinaryUrl` and `buildCloudinaryUrlVariants` take `version`; `getErrorMessage` takes `{ fallback }`; `retryWithBackoff` takes `maxRetryAfterMillis` (default 60 seconds); `getStoragePercent` takes `{ decimals }`; `formatCurrencyAmountWithoutSymbol` takes `currency`.
- `@timonwa/app-utilities/package.json` is exported.
