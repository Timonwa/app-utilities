# @timonwa/app-utilities

## 0.5.0

### Minor Changes

- [#9](https://github.com/Timonwa/app-utilities/pull/9) [`7c7aa07`](https://github.com/Timonwa/app-utilities/commit/7c7aa0733b5c90eb106d54535a56e730d4aeafc6) Thanks [@Timonwa](https://github.com/Timonwa)! - This release finishes a full review of every helper: it renames exports to one naming grammar, moves functions with more than two parameters to options objects, fixes security issues and wrong results across every module, adds a `locale` option wherever output was English-only, makes every helper work on React Native's Hermes, and requires Node 24. It breaks existing calls, so read "Breaking changes" before upgrading; every change below says what to write instead.
  
  Breaking changes:
  
  - Node 24 or later is required (was 20, which reached end of life in April 2026). Node 22 is still maintained until April 2027, but 24 is supported until April 2028.
  - Renamed, with nothing left under the old name:
    - Every date export spelled `ISO` now spells it `Iso`: `addDaysToISODate` → `addDaysToIsoDate`, `formatISOToShortDate` → `formatIsoToShortDate`, `convertDateToISOString` → `convertDateToIsoString`, `getTodayISODate` → `getTodayIsoDate`, `compareISODates` → `compareIsoDates`, and the same for the other 27 `ISO` names (`convertFirestoreTimestampToISOString` → `convertFirestoreTimestampToIsoString` included).
    - `getDaysDifferenceFromISO` → `getDaysBetweenIsoDates`; `isValidISODateString` → `isValidIsoDateTime` (it checks a date-time; `isValidIsoDate` checks a date).
    - `safeRedirectPath` → `getSafeRedirectPath`; `generateTransactionRef` → `generateTransactionReference`.
    - `convertNumberToOrdinal` → `formatNumberAsOrdinal`; `convertTimeTo12Hour` → `formatTimeComponentsTo12Hour`; `getTimeFromDate` → `formatDateToTime`; `getTimeFromFirestoreTimestamp` → `formatFirestoreTimestampToTime`; `convertFirestoreTimestampToDateTimeLocal` → `formatFirestoreTimestampToDateTimeLocal` (they return display strings).
    - `formatMillisToTime` → `formatMillisToClockDuration` and `formatSecondsToTime` → `formatSecondsToClockDuration` (they format a duration as `01:02:03`, not a time of day).
    - `convertCurrencyToMainUnit` → `convertCurrencyFromMinorUnit`; `convertCurrencyToSmallestUnit` → `convertCurrencyToMinorUnit`.
    - `formatNumberWithCommas` → `formatNumberWithGrouping` and `formatDecimalInputWithCommas` → `formatDecimalInputWithGrouping` (with a `locale`, the group mark can be a dot or a space).
    - Types: `CountryProps` → `Country`, `OgImageArgsProps` → `GetOgImageUrlOptions`, `CompressImageOptionsProps` → `CompressImageOptions`, `HttpErrorLikeProps` → `HttpErrorLike`, `FormatNumberWithCommasOptions` → `FormatNumberWithGroupingOptions`.
  - Options objects instead of extra positional parameters:
    - Arrays and strings: `getArraySortedByKey(rows, "n", { order: "desc", locale })`, `getArrayItemsByKeyValue(rows, { key, value })`, `getArrayItemsBySearchTerm(rows, query, { fields })`, `truncateString(text, 10, { ellipsis })`.
    - Numbers and money: `clampNumber(n, { min, max })`, `isNumberInRange(n, { min, max })`, `mapNumberToRange(n, { fromMin, fromMax, toMin, toMax })`, `calculateNumberPercentage(value, total, { decimals })`, `formatNumberWithLocale(n, { locale, ...intlOptions })`, `formatCompactNumber(n, { locale, compactDisplay })` (was `(n, "en-US")`), `formatCurrencyAmountWithoutSymbol(amount, { locale, currency })`, `getUsageLevel(percent, { medium, high, critical })`.
    - Dates and time: `formatDateToReadableDate(date, { locale, timeZone, ...intlOptions })` and the other readable and short formatters for Dates, ISO strings and millis; `formatDateToRelative(date, { locale })`, `formatIsoToRelative` and `formatMillisToRelative` (was `(date, "en")`); `getMillisDifference(start, end, { unit })`; `createDateFromComponents({ year, month, day })`; `formatTimeComponentsTo12Hour({ hours, minutes })`; `convertTimeTo24Hour({ hours, minutes, period })`; `isTimeInRange(time, { start, end })`; the Firestore formatters take `{ fallback, timeZone, locale }` instead of a bare fallback string.
    - Validation: `validateStringLength(value, { minLength, maxLength, fieldName })`, `validateNumberRange(value, { min, max, fieldName })`, `validateRequired(value, { fieldName })`, `validateFileType(file, { allowedTypes })`, `validateImageFile(file, { allowedTypes })`, `validateDocumentFile(file, { allowedTypes })`, and `validateFileSize(file, { maxSizeBytes })`, which now takes bytes like `validateVideoFile` (`validateFileSize(file, 5)` becomes `{ maxSizeBytes: 5 * 1024 * 1024 }`).
    - Random: `generateReadableCode({ length, groupSize, separator })`; `sanitizeReadableCodeInput(raw, options)` takes the same options.
    - Browser storage: `getLocalStorageItem(key, { defaultValue, validate })` (was `(key, defaultValue)`), the same for the session and with-expiry getters, and `setLocalStorageItemWithExpiry(key, value, { expiryMillis })` (was a positional milliseconds argument).
  - Return types that now match their contract: `extractIdFromSlug`, `extractNameFromSlug`, `extractSocialUsername`, `extractDateFromIsoString` and `extractTimeFromIsoString` return `undefined` instead of `""` when there is nothing to extract; `convertIsoStringToDate` returns `null` instead of an Invalid Date; `parseTimeString` returns `null` instead of guessing zeros; `convertTimeTo24Hour` returns `null` for an impossible time; `getTimeComponents` returns `null` for an invalid date; `createSerializedFirestoreTimestampFromMillis` and `createSerializedFirestoreTimestampFromDate` return `null` for missing or invalid input (was `{ seconds: 0, nanoseconds: 0 }`, NaN fields, or a throw); the rounding helpers (`roundNumberToDecimal`, `roundNumberToNearest`, `getRoundedCurrencyAmount`, `convertCurrencyToMinorUnit`, `convertCurrencyFromMinorUnit`) return `NaN` for `null` or `undefined` instead of passing it through or returning 0; `isValidDate` and `isValidMillis` narrow to the branded `ValidDate` and `ValidMillis` types, so a value that fails keeps its type instead of becoming `never`.
  - Validation and error copy. Every default message now says how to fix the problem, so tests that compare exact strings need updating; pass `messages` to keep your own copy.
    - `validateEmail`: "Invalid email format" → "Enter an email address in the correct format, like name@example.com"; "Email is required" → "Enter an email address".
    - `validateUrl`: "Invalid URL format" → "Enter a full web address, starting with `https://`"; `DEFAULT_URL_MESSAGES.invalidFormat` is now a function of `{ protocols }`.
    - `validateRequired`, `validateStringLength`, `validateNumberRange` without a `fieldName`: "Field is required" → "Complete this field", "Field must be at least 5 characters" → "Enter at least 5 characters", "Value must be a number" → "Enter a number"; message functions receive `fieldName: ""` (was "Field" or "Value"). Counts and bounds read naturally: "at least 1 character", "between 1 and 10", "1,000,000 or more".
    - The file validators name types as people know them: "Invalid file type: application/vnd.openxmlformats-officedocument.wordprocessingml.document. Allowed types: application/pdf" → "The selected file must be in PDF format, not Word"; a missing file gives the new `messages.required` ("Select a file"); `validateFileSize` shows the limit in the unit it fits ("…no larger than 0 MB" for a 1,000-byte limit → "…no larger than 1000 B"), and a missing `maxSizeBytes` fails every file (`null` used to mean 0).
    - Caller text in default messages (`fieldName`, type labels) is wrapped in Unicode isolates (U+2068…U+2069) so right-to-left names can't reorder the sentence.
    - `formatError`, `formatAuthError` and `getErrorMessage` share one fallback: "An unknown error occurred" / "An unexpected error occurred" → "Something went wrong. Try again."; `getErrorMessage` joins several API messages with "; " (was ", ").
  - Results that change for the better:
    - `getCountryByDialCode` returns the most populous country for a shared dial code (`+1` is the United States, `+44` the United Kingdom); `CountryCode` gains `UM` and `EH`, so a `Record<CountryCode, …>` needs those two keys; country names are current and accented (`"Türkiye"`, `"Iran"`, `"Côte d'Ivoire"`) and use CLDR's English short names ("Syrian Arab Republic" → "Syria", "Brunei Darussalam" → "Brunei", "Holy See (Vatican City State)" → "Vatican City", "Virgin Islands, British" → "British Virgin Islands", "Virgin Islands, U.S." → "U.S. Virgin Islands", "Falkland Islands (Malvinas)" → "Falkland Islands", "Bonaire, Sint Eustatius and Saba" → "Caribbean Netherlands", "Pitcairn" → "Pitcairn Islands"), so a few entries move in the sorted list; old names and common aliases ("Burma", "Cabo Verde", "Ivory Coast") are still found by `getCountryByName` and `searchCountriesByName`; the list is frozen.
    - `createSlugFromNameAndId` slugifies the name like `createSlugFromString` (`"Straße"` → `"strasse"`) and percent-encodes the id, so existing slugs may change; ids are still read back by `extractIdFromSlug`. A missing or empty id returns `""` (was the bare name slug, which read back the last word as the id).
    - Cloudinary: resized, blur and srcset URLs share one shape, with `f_auto` and `q_auto` as their own steps and no `dpr_auto` (`…/upload/w_768,c_limit,q_auto,f_auto,dpr_auto/v1/a.jpg` is now `…/upload/c_limit,w_768/f_auto/q_auto/v1/a.jpg`), `fetch` URLs are now transformed, and a step is added after an existing chain instead of merged into it. `buildCloudinaryUrl` puts `v1/` before a public id with a folder when no `version` is given, as Cloudinary's SDKs do (`…/upload/e_commerce/shoe`, which Cloudinary reads as an effect, is now `…/upload/v1/e_commerce/shoe`). A combined `f_auto,q_auto` step is replaced instead of repeated, and `buildCloudinarySrcset` on a URL already cropped to a width (`c_fill,w_300`) gives one candidate at that width instead of wider ones that delivered 300 px. Changed URLs are new derivatives the first time they're requested.
    - `compressImage` keeps PNG and WebP in their format, returns GIF and SVG unchanged unless you pass `type`, honours a requested `type` even when the result is larger, applies EXIF orientation, and returns the original when the browser can't decode the file.
    - Locale defaults: the date and Firestore formatters, `formatNumberWithLocale` and the currency formatters use the runtime's locale (the ISO and millis date formatters used `"en-US"`); pass `locale` for server rendering. Helpers whose output was English-only keep English as their default and gain `locale`. An invalid locale now falls back to the runtime's in every formatter (the readable, short and relative date formatters returned `""` or the fallback).
    - The short relative-time and duration formatters group thousands: `"1234y ago"` → `"1,234y ago"`, `"1000h 5m"` → `"1,000h 5m"`.
    - `formatCurrencyFromMinorUnit` and `formatCompactCurrencyAmount` return `""` for a missing or unknown currency (was the raw amount, so 1050 cents showed as "1050"); `formatCurrencyMapFromMinorUnits` drops such codes and non-finite totals.
    - `maskString` counts what a reader sees as one character: `maskString("👍👍👍👍👍", 3)` was `"•••••••\udc4d👍"` (a broken emoji) and is now `"••👍👍👍"`.
    - `extractSocialUsername` returns only real handles: `"javascript:alert(1)"`, `"mailto:a@b.com"` and `"jane doe"` came back unchanged and now give `undefined`.
    - `validateUrl` accepts only `http:` and `https:` unless you pass `{ protocols }`; `validatePassword`'s special-character rule accepts any non-letter, non-digit character and counts length in visible characters.
  
  Security:
  
  - `getClientIpFromHeaders` reads a named `x-forwarded-for` header, or any comma-separated list, from the right past `trustedProxyCount`, like the default; `{ header: "X-Forwarded-For" }` returned the leftmost entry, which the client controls. `header` is for single-value platform headers such as `cf-connecting-ip`.
  - `validateEmail`, `stripHtmlTagsFromString`, the case converters and `buildCloudinaryPublicId` no longer stall on long crafted input (a 200,000-character string took seconds to minutes).
  - `isTimingSafeEqual` returns `false` when either value is empty or missing, so an unset expected secret no longer lets every request through.
  - `validateUrl` rejects `javascript:`, `data:`, `vbscript:` and `file:` URLs by default.
  - `maskString` masks a value no longer than `visibleCharacters` in full, so a short CVV or PIN is never shown.
  - `getSafeRedirectPath` falls back for paths whose dot segments resolve to another host, such as `/%2e%2e//evil.com`.
  - `isCloudinaryUrl` checks the real hostname, so look-alike hosts are rejected; `buildCloudinaryUrl` returns `""` for a cloud name that isn't letters, digits, `-` and `_` (`"a/b"` built `…/a/b/image/upload/…`).
  - On Node 25 and later, the `/browser` storage helpers no longer read or write Node's process-wide storage during server rendering, where one user's data could reach the next request, and they no longer print stored values to the console.
  
  Fixed:
  
  - React Native (Hermes): `formatCountWithNoun` no longer throws (`Intl.PluralRules is not a constructor`), and the long relative-time formatters no longer return `""` or `"—"`; where an Intl API is missing, the relative-time, duration, ordinal, 12-hour, word-count and country-name helpers fall back to English.
  - Currency: HUF, IDR, PKR and 13 other currencies use their ISO 4217 minor units (`convertCurrencyToMinorUnit(1000, "HUF")` is `100000`, was `1000`); rounding is decimal-exact and half away from zero (`1.005` → `1.01`); tax and discount amounts are computed exactly, so `getRoundedCurrencyAmount(getCurrencyTaxAmount(4.1, 15))` is `0.62` (was `0.61`) and totals with tax or after a discount no longer lose a cent; `parseCurrencyString` returns `null` instead of guessing (`"1,5"`, `"5 apples 3"`) and keeps accounting negatives; formatters return `""` for missing values instead of `"$0.00"` or `"$NaN"`, never show `-0`, and format large and `bigint` amounts exactly.
  - Numbers and bytes: `isNumberOdd` and `isNumberEven` require integers; `formatNumberAsOrdinal(-1)` is `"-1st"`; `formatBytes(0.5)` is `"0.50 B"` and `1048575` is `"1.00 MB"`; `parseSizeToBytes` rejects `"1.2.3 MB"` and accepts `KiB`; `parseStringToNumber` rejects hex, binary and octal literals; `roundNumberToNearest(0.3, 0.1)` is `0.3`; `mapNumberToRange(5, null)` returns `NaN` instead of throwing.
  - Dates: a date-only ISO string is that calendar day in every time zone (west of UTC it read as the day before); non-ISO strings and impossible dates are invalid instead of guessed; hour and minute arithmetic is exact across DST; relative times carry to the next unit ("1 minute ago", not "60 seconds ago"); comparators sort invalid values last; `null` no longer reads as 1 January 1970; formatters return `""` instead of throwing or printing `"Invalid Date"`. `formatDateToIsoDate`, `formatMillisToIsoDate` and `getTodayIsoDate` read `timeZone: null` as not given, like every other date helper (they returned `""`).
  - Time and Firestore: `isTimeInRange` handles ranges across midnight; duration formatters return `""` for `NaN` and show negatives with a leading `-`; the 12-hour helpers reject impossible times; `floorDateTimeLocalToHour` and `floorDateTimeLocalToHalfHour` accept the seconds a `step` under 60 adds (`"2026-09-23T10:42:59"` gave `""`); `parseFirestoreTimestampToDate` returns `null` for invalid values, accepts ISO date-times with an offset, and copies a Date input.
  - Strings and arrays: slugs keep UUID ids whole; `decodeBase64Url` returns `null` for invalid input; `extractSocialUsername` reads Bluesky, mobile and country-subdomain URLs; `truncateString` and `reverseString` keep emoji and accents whole; `isStringPalindrome` works in every script; the case converters split on Unicode case and fold accents; searches ignore accents; `stripHtmlTagsFromString` drops script and style contents and spaces block elements; `countWordsInString` counts words in Chinese, Japanese and Thai (`"我喜欢学习中文"` was 1 word, now 4).
  - Validation and errors: validators accept `null`; `validateStringLength` counts visible characters; `findFirstErrorMessage` no longer overflows the stack on react-hook-form errors; `getErrorMessage`, `formatError` and `formatAuthError` read REST and OAuth error shapes and never throw; `getErrorRetryAfterSeconds` reads `Headers` and HTTP dates; `getErrorStatusCode` returns only real HTTP statuses.
  - `null` options no longer throw: `waitForMillis(ms, null)`, `buildQueryString(params, null)`, `buildCloudinaryUrl(null)` (now `""`), `buildCloudinaryUrlVariants(null)` (now `{}`), `buildShareUrl(null)` and `getOgImageUrl(null)` (now `""`).
  - Random and crypto: `getRandomNumberBetween` stays in range; the code generators handle any length; `generateUuid` throws a clear error where `crypto.randomUUID` is missing.
  - Browser: storage setters return whether the value was saved, `undefined` removes the key, `null` keys count as missing, the expiry helpers reject malformed entries, and the availability checks no longer delete a key of yours.
  
  Added:
  
  - `{ locale }` wherever output was English-only, with English as the default so output is unchanged until you pass one: `formatNumberWithGrouping`, `formatNumberToDecimal`, `formatNumberAsPercent` (`formatNumberAsPercent(0.123, 1, { locale: "de" })` → `"12,3 %"`), `formatBytes` (also `unitLabels`), `formatNumberAsOrdinal` (also `suffixes` by plural category), `formatDecimalInputWithGrouping` and `sanitizeDecimalInput` (`"1234,5"` with `de-DE` → `"1.234,5"`; was read as `"12,345"`), the short relative-time formatters, `formatMillisToDuration` and `formatMillisToShortDuration` (also `style`; `"long"` gives `"2 hours, 30 minutes"` for an aria-label), `formatTimeTo12Hour` and `formatTimeComponentsTo12Hour`, the ordinal date formatters, `capitalizeString`, `convertStringToTitleCase`, `humanizeConstant` and `getInitialsFromName` (Turkish `"istanbul"` → `"İstanbul"`), `countWordsInString`, `getCountryByName` and `searchCountriesByName` (`getCountryByName("Deutschland", { locale: "de" })` finds Germany).
  - `getCountryDisplayName(code, { locale })`: a country's name in any language ("DE" in `de` is "Deutschland").
  - `compactDisplay` on `formatCompactNumber` and `formatCompactCurrencyAmount` (`"long"` gives "1.5 million").
  - `formatCountWithNoun` puts the number where a form has `#` (`{ other: "#個" }` in `ja` gives `"3個"`).
  - `maskString(value, visible, { maskCharacter })`.
  - File validators take `typeLabels`, with the defaults exported as `DEFAULT_FILE_TYPE_LABELS`; `getErrorMessage` takes `separator`.
  - `{ timeZone }` on day arithmetic, the today checks, the start/end millis helpers, `getTodayIsoDate`, `formatDateToTime` and the date and Firestore formatters, so a server and a browser agree.
  - A `messages` option on every validator, with the English defaults exported as `DEFAULT_*_MESSAGES`.
  - `buildCloudinaryUrl` and `buildCloudinaryUrlVariants` take `version`; `getErrorMessage` takes `{ fallback }`; `retryWithBackoff` takes `maxRetryAfterMillis` (default 60 seconds); `getStoragePercent` takes `{ decimals }`; `formatCurrencyAmountWithoutSymbol` takes `currency`.
  - `@timonwa/app-utilities/package.json` is exported.
  - The API reference moved out of the README into `docs/`, one page per module with every function's signature, options, behaviour and examples. The pages ship in the package, so you can read them in `node_modules/@timonwa/app-utilities/docs/`.

- [#9](https://github.com/Timonwa/app-utilities/pull/9) [`d6df91f`](https://github.com/Timonwa/app-utilities/commit/d6df91f65495c557922188d44e9f62ea3b481ee1) Thanks [@Timonwa](https://github.com/Timonwa)! - You can now build slugs, query strings, CSV files, share links and HMAC signatures, read `datetime-local` values in a chosen time zone, retry failed calls with backoff, and read a client's IP safely, without writing those helpers yourself. No existing function changes behaviour, so no action is needed to upgrade.
  
  Added:
  
  - `createSlugFromString` makes a URL slug from any text, folding accents ("Fête" → "fete") and keeping words whole under an optional `maxLength`.
  - `escapeHtml` and `decodeHtmlEntities` escape text for HTML and decode character references, in one pass so `&amp;lt;` never becomes `<`.
  - `serializeJsonLd` turns data into JSON you can inline in a `<script type="application/ld+json">` without a `</script>` in a title closing the tag.
  - `formatCountWithNoun` writes "1 task" or "3 tasks" using the locale's plural rules, so languages with more than two forms work.
  - `joinFullName`, `getInitialsFromName` and `normalizeEmailAddress` join a first and last name, take up to two initials, and give one stored form of an email address.
  - `buildQueryString` builds a query string that skips `undefined` and `null` and repeats keys for arrays.
  - `joinUrlPath` joins a base URL and paths with single slashes, keeping the base's own path.
  - `isHttpUrl` and `isExternalUrl` check whether a link is an absolute web URL, and whether it leaves your site.
  - `buildShareUrl` builds share links for X, Facebook, LinkedIn, WhatsApp, Telegram, Reddit and email.
  - `parseDateTimeLocal` reads an `<input type="datetime-local">` value as wall-clock time in an IANA time zone, returning `null` for a time a DST change skips or repeats unless you choose one. `formatDateToDateTimeLocal` turns an instant back into that value, and `getTimeZoneOffsetInMinutes` gives a zone's UTC offset at an instant.
  - `getFormDataString` and `getFormDataFile` read submitted `FormData`, treating blank fields and untouched file inputs as absent.
  - `isFetchNetworkError` tells a `fetch` that got no response (offline, DNS failure, connection refused) from other errors, in browsers, Node, Deno, Bun and Cloudflare Workers.
  - `createHmacSignature` and `verifyHmacSignature` sign and verify messages with Web Crypto. Verification compares in constant time and returns `false` for an empty secret instead of accepting it.
  - New `async` module: `waitForMillis` waits with `AbortSignal` support, and `retryWithBackoff` retries with exponential backoff and jitter, letting a server's `Retry-After` set the wait.
  - New `csv` module: `buildCsvFromRows` writes RFC 4180 CSV and stops a cell like `=SUM(A1)` running as a spreadsheet formula, and `parseCsvToRows` reads CSV, returning `null` for malformed input.
  - New `request` module: `getClientIpFromHeaders` reads `X-Forwarded-For` from the right, past the proxies you trust, so a client can't spoof its IP.
  - New `/browser` module `file`: `downloadBlobAsFile` saves a Blob through the browser's download flow.
  
  Changed:
  
  - `formatDateToIsoDate` accepts an optional `{ timeZone }` and returns that zone's calendar date, which a server running in UTC needs. Without it, the result is the same as before.

## 0.4.2

### Patch Changes

- [#5](https://github.com/Timonwa/app-utilities/pull/5) [`f28b63a`](https://github.com/Timonwa/app-utilities/commit/f28b63a61bc55677783c7660a1b5cb22a21d81d6) Thanks [@Timonwa](https://github.com/Timonwa)! - `formatCompactCurrencyAmount` now formats whole amounts identically on every supported Node version. The minimum fraction digits were left to the engine, and ICU 76 and earlier derive them from the currency's own digits — so `formatCompactCurrencyAmount(950, "USD")` produced `"$950.0"` on Node 22 but `"$950"` on Node 26.

## 0.4.1

### Patch Changes

- [`fd36d0e`](https://github.com/Timonwa/app-utilities/commit/fd36d0efded50289c4f1b0e42655e328a31e73ae) Thanks [@Timonwa](https://github.com/Timonwa)! - Fix six utilities that mishandled edge inputs:
  
  - `maskString(value, 0)` returned the mask followed by the full value — it now hides everything.
  - `isValidISODate` accepted impossible dates such as `"2024-02-31"`, which V8 rolls into the next month.
  - `addMinutesToTime` produced `"-1:-15"` instead of wrapping backwards across midnight.
  - `formatTimeTo12Hour` returned `"12:NaN AM"` for non-numeric segments instead of the documented `""`.
  - `extractSocialUsername` returned `"in"` for LinkedIn profile URLs.
  - `READABLE_CODE_REGEX` matched the letter `L`, which the readable-code alphabet excludes as ambiguous.

## 0.4.0

### Minor Changes

- [`600f168`](https://github.com/Timonwa/app-utilities/commit/600f1686a278103e679c2dc3598c3dadc5548802) Thanks [@Timonwa](https://github.com/Timonwa)! - Complete the `firestore` module to the full house matrix — guards for serialized wire shapes and parser inputs, exact converters to Date/millis/ISO, serialized-shape creators (fixtures and payloads without the SDK), the full fallback-safe format family (iso/readable/readable-date-time/short/relative/relative-short/ordinal/time), and `compareFirestoreTimestamps` plus in-future/in-past/today checks. Date arithmetic stays in the `date` module — parse to a Date, do the math there, and write the Date back (Firestore accepts it natively).

## 0.3.0

### Minor Changes

- [`4f2d247`](https://github.com/Timonwa/app-utilities/commit/4f2d2474cad2255960c93d6eeb6b46c25d3bed78) Thanks [@Timonwa](https://github.com/Timonwa)! - Add a `firestore` module — dependency-free helpers for the shapes a Firestore Timestamp actually arrives in: `parseFirestoreTimestampToDate` (any wire/SDK shape → `Date | null`), `getFirestoreTimestampSortMillis` (0-sentinel millis for sort pipelines), `convertFirestoreTimestampToDateTimeLocal` (the `datetime-local` input value), and the duck-typed `isFirestoreTimestamp` guard.
  
  Add a `crypto` module — `hashTextToSha256Hex` (Web Crypto, async, runs in Node/browser/edge) and `isTimingSafeEqual` (constant-time string comparison for tokens and signatures, no early return on length or position).

## 0.2.0

### Minor Changes

- [`d15c118`](https://github.com/Timonwa/app-utilities/commit/d15c1183d89b8d7bbb2bb2b3bac6f36d1a67854a) Thanks [@Timonwa](https://github.com/Timonwa)! - The full library: 17 modules, ~290 functions, ported from real production codebases and corrected on the way in.
  
  **Universal entry** — `array`, `bytes`, `cloudinary`, `country`, `currency`, `date` (Date ⇄ ISO ⇄ millis in one module, with a closed conversion matrix and an enforced add/subtract mirror), `error`, `form`, `number`, `random`, `string`, `time`, `url`, `validation`.
  
  **`/browser` entry** — `clipboard`, `image`, `storage`.
  
  Highlights over typical hand-rolled versions: calendar arithmetic clamps (Jan 31 + 1 month is Feb 28/29), YYYY-MM-DD output is the local date rather than UTC-shifted, per-currency minor-unit digits come from Intl (JPY-safe), case conversion keeps digits attached to their word, `parse*` returns `null` instead of guessing, crypto randomness for redeemable codes, and every validator returns one `{ valid, message? }` shape. One dependency: `date-fns`, for the four things worth a dependency.
