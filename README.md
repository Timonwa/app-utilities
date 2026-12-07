# @timonwa/app-utilities

Typed helper functions for apps: formatting, dates and time zones, strings, money, files and validation.

[![npm](https://img.shields.io/npm/v/@timonwa/app-utilities)](https://www.npmjs.com/package/@timonwa/app-utilities)
[![CI](https://github.com/Timonwa/app-utilities/actions/workflows/ci.yml/badge.svg)](https://github.com/Timonwa/app-utilities/actions/workflows/ci.yml)

## Contents

- [Prerequisites](#prerequisites)
- [Quickstart](#quickstart)
- [Two entry points](#two-entry-points)
- [API reference](#api-reference)
- [Conventions](#conventions)
- [Support and security](#support-and-security)
- [Contributing](#contributing)
- [License](#license)

## Prerequisites

- Node 24 or later.
- TypeScript or a bundler using modern module resolution (`bundler`, `node16` or `nodenext`). The pre-TS-4.7 `node` mode isn't supported, because subpath exports can't work under it.

The package ships ESM and CJS with type declarations and is side-effect free, so bundlers drop what you don't import. Its one dependency is `date-fns`, for calendar arithmetic.

## Quickstart

```bash
npm install @timonwa/app-utilities
# or: pnpm add @timonwa/app-utilities · yarn add @timonwa/app-utilities
```

```ts
import {
  formatBytes,
  formatDateToRelative,
  truncateString,
} from "@timonwa/app-utilities";

formatBytes(1_572_864); // "1.50 MB"
formatDateToRelative(new Date(Date.now() - 7_200_000), { locale: "en" }); // "2 hours ago"
truncateString("This is a long string", 10); // "This is a…"
```

## Two entry points

The root export runs anywhere — Next.js on the server or the client, React Native, Node, a worker. Nothing in it touches `window`, `document`, `navigator`, or `localStorage`.

Anything that needs a browser API lives behind `/browser`, so importing it is a deliberate act rather than a runtime surprise:

```ts
import { copyTextToClipboard, setLocalStorageItem } from "@timonwa/app-utilities/browser";
```

That split exists for server rendering as much as for React Native — `localStorage` is undefined during SSR, and an import line is a better place to catch that than a production stack trace. Every browser function still guards for its API being absent, so a stray import degrades instead of throwing.

<!-- api:start -->

## API reference

Generated from the source JSDoc — CI fails when it drifts, so what you read here is what the code does.

Jump to: [array](#array) · [async](#async) · [bytes](#bytes) · [cloudinary](#cloudinary) · [country](#country) · [crypto](#crypto) · [csv](#csv) · [currency](#currency) · [date](#date) · [error](#error) · [firestore](#firestore) · [form](#form) · [number](#number) · [random](#random) · [request](#request) · [string](#string) · [time](#time) · [url](#url) · [validation](#validation) · [browser/clipboard](#browserclipboard) · [browser/file](#browserfile) · [browser/image](#browserimage) · [browser/storage](#browserstorage)

### Universal — `@timonwa/app-utilities`

#### `array`

```ts
const upcoming = getArraySortedByKey(events, "startDate");
const visible = getArrayItemsBySearchTerm(upcoming, query, { fields: ["name", "venue"] });
const pages = getArrayChunks(visible, 20); // page-sized slices
```

<details>
<summary>All 18 exports</summary>

- **`getArrayChunks(array, size)`** — Splits an array into chunks of at most `size` items, the last one holding the remainder. `getArrayChunks([1, 2, 3, 4, 5], 2) // [[1, 2], [3, 4], [5]]`
- **`getArrayDifference(array, exclude)`** — Returns the items of the first array that are not present in the second. `getArrayDifference([1, 2, 3], [2, 4]) // [1, 3]`
- **`getArrayIntersection(first, second)`** — Values present in both arrays — completes the set trio with `getArrayDifference` and `getArrayUnion`. `getArrayIntersection([1, 2, 3], [2, 3, 4]) // [2, 3]`
- **`getArrayItemAtIndex(array, index)`** — Returns the item at the given index, supporting negative indexes, or undefined when out of range. `getArrayItemAtIndex([10, 20, 30], -1) // 30`
- **`getArrayItemById(array, id)`** — Finds the first item whose `id` matches, or undefined when none does. `getArrayItemById([{ id: 1 }, { id: 2 }], 2) // { id: 2 }`
- **`getArrayItemsByKeyValue(array, options)`** — Returns every item whose own value at `key` strictly equals `value`. `getArrayItemsByKeyValue([{ role: "admin" }, { role: "user" }], { key: "role", value: "admin" }) // [{ role: "admin" }]`
- **`getArrayItemsBySearchTerm(array, searchTerm, options)`** — Case- and accent-insensitive "contains" across the given fields, so "curacao" finds "Curaçao". `getArrayItemsBySearchTerm([{ name: "Alice" }, { name: "Bob" }], "ALI", { fields: ["name"] }) // [{ name: "Alice" }]`
- **`getArraySortedByKey(array, key, options)`** — Sorts a copy by one key: numbers and dates in order, everything else as text through a collator, so "item 10" follows "item 9". `getArraySortedByKey([{ age: 30 }, { age: 20 }], "age", { order: "desc" }) // [{ age: 30 }, { age: 20 }]`
- **`getArrayUnion(first, second)`** — Merges two arrays into one with duplicates removed, keeping first-seen order. `getArrayUnion([1, 2], [2, 3]) // [1, 2, 3]`
- **`getArrayWithoutDuplicates(array)`** — Removes duplicate values, keeping the first occurrence of each. `getArrayWithoutDuplicates([1, 2, 2, 3]) // [1, 2, 3]`
- **`getFirstArrayItem(array)`** — Returns the first item of the array, or undefined when it is empty. `getFirstArrayItem([1, 2, 3]) // 1`
- **`getFlattenedArray(array)`** — Flattens an array of arrays by one level, dropping entries that are not arrays. `getFlattenedArray([[1, 2], [3, 4]]) // [1, 2, 3, 4]`
- **`getLastArrayItem(array)`** — Returns the last item of the array, or undefined when it is empty. `getLastArrayItem([1, 2, 3]) // 3`
- **`getShuffledArray(array)`** — Returns a shuffled copy (Fisher–Yates), leaving the input alone. `getShuffledArray([1, 2, 3, 4]) // e.g. [3, 1, 4, 2]`
- **`groupArrayByConsecutiveKey(array, getKey)`** — Groups runs of adjacent items that share a key, preserving order. `groupArrayByConsecutiveKey(["a", "a", "b", "a"], (letter) => letter) // [{ key: "a", items: ["a", "a"] }, { key: "b", items: ["b"] }, { key: "a", items: ["a"] }]`
- **`hasArrayItem(array, value)`** — Checks whether the array contains the given value. `hasArrayItem([1, 2, 3], 2) // true`
- **`isArrayEmpty(array)`** — Checks whether the array has no items. `isArrayEmpty([]) // true`
- **`rankByTiers(tiers)`** — Builds a rank function from an ordered list of predicates: the index of the first one an item matches, or `tiers.length` for none. `rankByTiers<number>([(n) => n > 10, (n) => n > 0])(5) // 1`

Types: `GetArrayItemsByKeyValueOptions`, `GetArrayItemsBySearchTermOptions`, `GetArraySortedByKeyOptions`

</details>

#### `async`

```ts
const data = await retryWithBackoff(() => fetchReport(id), {
  attempts: 4,
  shouldRetry: isFetchNetworkError,
});
await waitForMillis(500, { signal: controller.signal }); // rejects if aborted
```

<details>
<summary>All 2 exports</summary>

- **`retryWithBackoff(task)`** — Runs a task, retrying failures with exponential backoff and full jitter until it succeeds, `shouldRetry` returns false, or `attempts` (3) run out, then rethrows the last error. `await retryWithBackoff(() => fetch("https://example.com/report"), { attempts: 4, shouldRetry: isFetchNetworkError }) // Response, after up to 3 retries on network errors`
- **`waitForMillis(milliseconds, options)`** — A promise that resolves after a number of milliseconds, or rejects with the signal's reason if `signal` aborts first. `await waitForMillis(500, { signal: AbortSignal.timeout(1000) }) // undefined, 500 ms later`

Types: `RetryWithBackoffOptions`, `WaitForMillisOptions`

</details>

#### `bytes`

```ts
formatBytes(file.size); // "4.20 MB"
const limit = parseSizeToBytes("50 MB"); // 52428800
getUsageLevel(getStoragePercent(used, quota)); // "high" -> map to your own colours
```

<details>
<summary>All 14 exports</summary>

- **`convertBytesToGigabytes(bytes)`** — Converts bytes to gigabytes (base 1024), without rounding. `convertBytesToGigabytes(1073741824) // 1`
- **`convertBytesToKilobytes(bytes)`** — Converts bytes to kilobytes (base 1024), without rounding. `convertBytesToKilobytes(2048) // 2`
- **`convertBytesToMegabytes(bytes)`** — Converts bytes to megabytes (base 1024), without rounding. `convertBytesToMegabytes(1048576) // 1`
- **`convertBytesToTerabytes(bytes)`** — Converts bytes to terabytes (base 1024), without rounding. `convertBytesToTerabytes(1099511627776) // 1`
- **`convertGigabytesToBytes(gigabytes)`** — Converts gigabytes to bytes (base 1024), without rounding. `convertGigabytesToBytes(1) // 1073741824`
- **`convertGigabytesToMegabytes(gigabytes)`** — Converts gigabytes to megabytes (base 1024), without rounding. `convertGigabytesToMegabytes(1.5) // 1536`
- **`convertKilobytesToBytes(kilobytes)`** — Converts kilobytes to bytes (base 1024), without rounding. `convertKilobytesToBytes(2) // 2048`
- **`convertMegabytesToBytes(megabytes)`** — Converts megabytes to bytes (base 1024), without rounding. `convertMegabytesToBytes(1) // 1048576`
- **`convertMegabytesToGigabytes(megabytes)`** — Converts megabytes to gigabytes (base 1024), without rounding. `convertMegabytesToGigabytes(1536) // 1.5`
- **`convertTerabytesToBytes(terabytes)`** — Converts terabytes to bytes (base 1024), without rounding. `convertTerabytesToBytes(1) // 1099511627776`
- **`formatBytes(bytes, decimals = 2, options)`** — Formats a size in binary units (1 KB = 1024 B), picking the largest unit the rounded value fits into, with 2 decimals by default — so 1023.999 KB is "1.00 MB". `formatBytes(1572864) // "1.50 MB"`
- **`getStoragePercent(used, limit, options)`** — How much of a quota is used, as a percentage rounded half away from zero to whole percent by default — so 999 of 1000 is 100; pass `decimals: 1` for 99.9. `getStoragePercent(512, 1024) // 50`
- **`getUsageLevel(percent, options)`** — Buckets a usage percentage into a band, so the caller maps the band to its own colours. `getUsageLevel(95) // "critical"`
- **`parseSizeToBytes(size)`** — Parses a human-written size into bytes, in binary units: KB and KiB are both 1024 bytes, MB and MiB 1024², up to PB. `parseSizeToBytes("1.5 MB") // 1572864`

Types: `ByteUnit`, `FormatBytesOptions`, `GetStoragePercentOptions`, `UsageLevel`, `GetUsageLevelOptions`

</details>

#### `cloudinary`

```ts
const url = buildCloudinaryUrl({ cloudName, publicId, version });
<img src={buildCloudinaryResizedUrl(url, 1024)} srcSet={buildCloudinarySrcset(url)} sizes="(max-width: 768px) 100vw, 768px" />
```

<details>
<summary>All 10 exports</summary>

- **`applyCloudinaryTransform(url, transform)`** — Inserts a transform into an `upload` or `fetch` delivery URL as its own step, after the chain already there but before a trailing `f_auto`/`q_auto`, which stay last; never inside a fetched remote URL. `applyCloudinaryTransform("https://res.cloudinary.com/demo/image/upload/f_auto/q_auto/v1/a.jpg", "e_grayscale") // "https://res.cloudinary.com/demo/image/upload/e_grayscale/f_auto/q_auto/v1/a.jpg"`
- **`buildCloudinaryBlurUrl(url)`** — A tiny, heavily blurred version to show behind the real image while it loads: `c_limit,w_40/e_blur:1000/f_auto/q_auto:low` inserted like `applyCloudinaryTransform`, replacing an `f_auto`/`q_auto` the URL already ends with, apart or combined. `buildCloudinaryBlurUrl("https://res.cloudinary.com/demo/image/upload/v1/a.jpg") // "https://res.cloudinary.com/demo/image/upload/c_limit,w_40/e_blur:1000/f_auto/q_auto:low/v1/a.jpg"`
- **`buildCloudinaryPublicId(segments)`** — Joins path segments into a Cloudinary `public_id`, dropping empty, `null` and `undefined` segments and replacing the characters Cloudinary treats specially in a URL. `buildCloudinaryPublicId(["events", "ev_1", "ph_2"]) // "events/ev_1/ph_2"`
- **`buildCloudinaryResizedUrl(url, width)`** — The image at most `width` pixels wide, as `c_limit,w_<width>/f_auto/q_auto` inserted like `applyCloudinaryTransform`: `c_limit` never upscales, and `f_auto`/`q_auto` end the URL, replacing ones it already ends with, apart or combined (`f_auto,q_auto`). `buildCloudinaryResizedUrl("https://res.cloudinary.com/demo/image/upload/v1/a.jpg", 768) // "https://res.cloudinary.com/demo/image/upload/c_limit,w_768/f_auto/q_auto/v1/a.jpg"`
- **`buildCloudinarySrcset(url, widths = DEFAULT_RESPONSIVE_WIDTHS)`** — A `srcset` value with one `c_limit,w_<width>/f_auto/q_auto` candidate per width, in the order given; the `w` descriptor lets the browser pick for screen density, so no `dpr_auto`. `buildCloudinarySrcset("https://res.cloudinary.com/demo/image/upload/v1/a.jpg", [480]) // "https://res.cloudinary.com/demo/image/upload/c_limit,w_480/f_auto/q_auto/v1/a.jpg 480w"`
- **`buildCloudinaryUrlVariants(options)`** — Builds one URL per named transform from a single public id and version, keyed and typed by the `variants` map you pass. `buildCloudinaryUrlVariants({ cloudName: "demo", publicId: "a", version: 1, variants: { thumb: "c_fill,g_auto,w_96,h_96/f_auto/q_auto" } }) // { thumb: "https://res.cloudinary.com/demo/image/upload/c_fill,g_auto,w_96,h_96/f_auto/q_auto/v1/a" }`
- **`buildCloudinaryUrl(options)`** — Builds an `upload` delivery URL from the stored public id and version; omit `transform` for the original. `buildCloudinaryUrl({ cloudName: "demo", publicId: "blog-covers/post-42", version: 1712345678, transform: "c_limit,w_800/f_auto/q_auto" }) // "https://res.cloudinary.com/demo/image/upload/c_limit,w_800/f_auto/q_auto/v1712345678/blog-covers/post-42"`
- **`DEFAULT_RESPONSIVE_WIDTHS`** — The widths `buildCloudinarySrcset` covers by default, phone to large desktop; top your own ladder at about twice the largest width the image renders at.
- **`extractPublicIdFromCloudinaryUrl(url)`** — Recovers the `public_id` from an `upload`, `private` or `authenticated` delivery URL, the inverse of `buildCloudinaryUrl`; `undefined` for `fetch` and other URLs. `extractPublicIdFromCloudinaryUrl("https://res.cloudinary.com/demo/image/upload/c_limit,w_800/v1712345678/blog%20covers/post-42.jpg") // "blog covers/post-42"`
- **`isCloudinaryUrl(url)`** — Checks whether a URL is served from the Cloudinary delivery host (res.cloudinary.com) over `https:`, `http:` or a protocol-relative `//`. `isCloudinaryUrl("https://res.cloudinary.com/demo/image/upload/a.jpg") // true`

Types: `BuildCloudinaryUrlVariantsOptions`, `CloudinaryAssetType`, `BuildCloudinaryUrlOptions`

</details>

#### `country`

```ts
getCountryByCode("NG")?.flag; // "🇳🇬"
searchCountriesByName(query); // filter a country picker as the user types; accents ignored
```

<details>
<summary>All 6 exports</summary>

- **`COUNTRIES_LIST`** — All 250 countries and territories, sorted by English name — the name, flag emoji, ISO 3166-1 alpha-2 code, and international dial code of each. `COUNTRIES_LIST.length // 250`
- **`getCountryByCode(code)`** — Looks a country up by its ISO 3166-1 alpha-2 code, ignoring case and surrounding spaces. `getCountryByCode("ng")?.name // "Nigeria"`
- **`getCountryByDialCode(dialCode)`** — Looks a country up by its international dial code, with or without the `+`. `getCountryByDialCode("+234")?.code // "NG"`
- **`getCountryByName(name, options)`** — Looks a country up by its full name, ignoring case, accents and surrounding spaces. `getCountryByName("reunion")?.name // "Réunion"`
- **`getCountryDisplayName(code, options)`** — A country's name in the user's language, via `Intl.DisplayNames`: "DE" is "Deutschland" in German. `getCountryDisplayName("DE", { locale: "de" }) // "Deutschland"`
- **`searchCountriesByName(query, options)`** — All countries whose name contains the query, ignoring case and accents — for filtering a country picker as the user types ("curacao" finds Curaçao). `searchCountriesByName("guinea").length // 4`

Types: `Country`, `CountryCode`, `GetCountryByNameOptions`, `GetCountryDisplayNameOptions`, `SearchCountriesByNameOptions`

</details>

#### `crypto`

```ts
if (!isTimingSafeEqual(providedToken, expectedToken)) return notFound(); // no timing leak
const checksum = await hashTextToSha256Hex(payload); // node, browser, and edge
```

<details>
<summary>All 4 exports</summary>

- **`createHmacSignature(message, options)`** — An HMAC signature of a message for signed links and tokens — SHA-256 as hex unless `algorithm` and `encoding` say otherwise. `await createHmacSignature("user-42", { secret: "s3cret" }) // "1136c48073bd2ba64f2a18895ff27ecfa11e24ccd2d86972ace148983668a992"`
- **`hashTextToSha256Hex(text)`** — SHA-256 of a UTF-8 string as lowercase hex. `await hashTextToSha256Hex("hello") // "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824"`
- **`isTimingSafeEqual(a, b)`** — Constant-time string comparison for secrets — tokens, signatures, codes. `isTimingSafeEqual("tok_9f2c", "tok_9f2c") // true`
- **`verifyHmacSignature(message, options)`** — Whether `signature` is the HMAC of a message, compared in constant time — SHA-256 and case-insensitive hex unless told otherwise. `await verifyHmacSignature("user-42", { signature: "1136c48073bd2ba64f2a18895ff27ecfa11e24ccd2d86972ace148983668a992", secret: "s3cret" }) // true`

Types: `CreateHmacSignatureOptions`, `HmacAlgorithm`, `HmacSecret`, `SignatureEncoding`, `VerifyHmacSignatureOptions`

</details>

#### `csv`

```ts
const csv = buildCsvFromRows([["name", "email"], ...users.map((u) => [u.name, u.email])]); // formula cells neutralized
const rows = parseCsvToRows(upload); // string[][] | null when malformed
```

<details>
<summary>All 2 exports</summary>

- **`buildCsvFromRows(rows, options)`** — A CSV document from rows of cells, quoted per RFC 4180, with CRLF line endings unless `lineEnding` says otherwise. `buildCsvFromRows([["name", "note"], ["Ada", "said \"hi\"; left"]]) // 'name,note\r\nAda,"said ""hi""; left"'`
- **`parseCsvToRows(text, options)`** — Rows of string cells from CSV text, per RFC 4180: quoted fields may hold delimiters, line breaks and doubled quotes; any line ending works; a byte-order mark is dropped. `parseCsvToRows('name,note\r\nAda,"said ""hi"", left"') // [["name", "note"], ["Ada", 'said "hi", left']]`

Types: `CsvCell`, `BuildCsvFromRowsOptions`, `ParseCsvToRowsOptions`

</details>

#### `currency`

```ts
formatCurrencyFromMinorUnit(123450, "NGN", { locale: "en-NG" }); // "₦1,234.50"
const amount = parseCurrencyString(input); // number | null — "free" is not 0
```

<details>
<summary>All 17 exports</summary>

- **`convertCurrencyAmount(amount, exchangeRate)`** — Multiplies an amount by an exchange rate. `convertCurrencyAmount(100, 1.5) // 150`
- **`convertCurrencyFromMinorUnit(amount, currency)`** — Minor units to main units — kobo to naira, cents to dollars. `convertCurrencyFromMinorUnit(1250) // 12.5`
- **`convertCurrencyToMinorUnit(amount, currency)`** — Main units to minor units — naira to kobo, dollars to cents — using the currency's ISO 4217 minor units (100 for USD and HUF, 1 for JPY, 1000 for KWD). `convertCurrencyToMinorUnit(12.5) // 1250`
- **`formatCompactCurrencyAmount(amount, currency, options)`** — Formats a main-unit amount in compact notation for dashboards — "₦1.5M", "$2.3K". `formatCompactCurrencyAmount(1_500_000, "NGN", { locale: "en-NG" }) // "₦1.5M"`
- **`formatCurrencyAmountWithoutSymbol(amount, options)`** — Formats a main-unit amount with locale-aware separators and fixed decimals but no symbol, for a field or column that already names the currency: the currency's display digits (0 for JPY), else 2, and never `"-0.00"`. `formatCurrencyAmountWithoutSymbol(1500, { locale: "en-US", currency: "JPY" }) // "1,500"`
- **`formatCurrencyFromMinorUnit(minorUnitAmount, currency, options)`** — Formats a minor-unit amount (kobo, cents) as a currency string, exact at any size: it moves the decimal point by the ISO 4217 minor units and shows Intl's display digits, so 12345 HUF fillér is 123 forints, and never shows `"-$0.00"`. `formatCurrencyFromMinorUnit(123450, "NGN", { locale: "en-NG" }) // "₦1,234.50"`
- **`formatCurrencyMapFromMinorUnits(values, options)`** — Formats a currency-code → minor-unit-amount map as display strings for a stat card, sorted by descending main-unit face value (no exchange rates), so ¥1,000 ranks above $45 (4500 cents). `formatCurrencyMapFromMinorUnits({ NGN: 12_000_000, USD: 4500 }, { locale: "en-NG" }) // ["₦120,000.00", "US$45.00"]`
- **`getCurrencyAmountAfterDiscount(originalPrice, discountPercentage)`** — What remains after a percentage discount. `getCurrencyAmountAfterDiscount(100, 20) // 80`
- **`getCurrencyAmountWithTax(price, taxRate)`** — A price with tax added, given a percentage rate. `getCurrencyAmountWithTax(100, 7.5) // 107.5`
- **`getCurrencyDiscountAmount(originalPrice, discountPercentage)`** — The discount portion of a price, given a percentage. `getCurrencyDiscountAmount(100, 20) // 20`
- **`getCurrencyFractionDigits(currency)`** — How many minor-unit digits a currency has, from ISO 4217 — 2 for NGN, USD and HUF, 0 for JPY, 3 for KWD and IQD. `getCurrencyFractionDigits("HUF") // 2`
- **`getCurrencySymbol(currency, locale)`** — The symbol a currency renders with — resolved from Intl, not a hand-kept map. `getCurrencySymbol("NGN", "en-NG") // "₦"`
- **`getCurrencyTaxAmount(price, taxRate)`** — The tax portion of a price, given a percentage rate. `getCurrencyTaxAmount(100, 7.5) // 7.5`
- **`getRoundedCurrencyAmount(amount, fractionDigits)`** — Rounds a main-unit amount to 2 decimals by default — the half-up rounding a customer expects on a receipt, applied away from zero for negatives and on the decimal the amount prints as, so `1.005` is `1.01`, not `1`. `getRoundedCurrencyAmount(12.3456) // 12.35`
- **`isValidCurrencyAmount(amount)`** — Whether a value is a finite, non-negative number — the minimum bar for an amount of money a form should accept. `isValidCurrencyAmount(-1) // false`
- **`isValidCurrencyString(value)`** — Whether a string parses to a valid non-negative amount under `parseCurrencyString`'s strict rules, so `"1,5"` and `"5 apples 3"` are invalid. `isValidCurrencyString("₦1,200.50") // true`
- **`parseCurrencyString(value, options)`** — Parses a currency string such as `"$1,234.50"` or `"(₦1,234)"` into a number, or `null` when it isn't one — it never guesses. `parseCurrencyString("₦1,234.50") // 1234.5`

Types: `FormatCompactCurrencyAmountOptions`, `FormatCurrencyAmountWithoutSymbolOptions`, `FormatCurrencyFromMinorUnitOptions`, `FormatCurrencyMapFromMinorUnitsOptions`, `ParseCurrencyStringOptions`

</details>

#### `date`

```ts
formatDateToRelative(post.createdAt, { locale: "en" }); // "2 hours ago"
const due = addMonthsToDate(new Date(), 1); // clamps: Jan 31 + 1mo = Feb 28/29
getTodayIsoDate({ timeZone: "Africa/Lagos" }); // that zone's calendar date, never UTC-shifted
const startsAt = parseDateTimeLocal(form.startsAt, { timeZone: "Africa/Lagos" }); // Date | null
```

<details>
<summary>All 101 exports</summary>

- **`addDaysToDate(date, days)`** — Adds calendar days to a date on the runtime's local calendar, keeping the time of day across DST; a fraction then adds that share of 24 hours (1.5 is a day and 12 hours). `addDaysToDate(new Date(2024, 0, 1), 5).toDateString() // "Sat Jan 06 2024"`
- **`addDaysToIsoDate(isoString, days, options)`** — Adds calendar days to an ISO string, keeping the time of day, and returns a full ISO string; a fraction then adds that share of 24 hours. `addDaysToIsoDate("2024-01-15T12:00:00.000Z", 5) // "2024-01-20T12:00:00.000Z"`
- **`addDaysToMillis(millis, days, options)`** — Adds days to a millis timestamp. `addDaysToMillis(Date.UTC(2024, 0, 15), 5) // 1705708800000`
- **`addHoursToDate(date, hours)`** — Adds exact hours to a Date — elapsed time, so +2 hours across a DST change is still two hours later, and a fraction counts (1.5 is 90 minutes). `addHoursToDate(new Date("2024-01-15T10:00:00Z"), 3).toISOString() // "2024-01-15T13:00:00.000Z"`
- **`addHoursToIsoDate(isoString, hours)`** — Adds exact hours to an ISO string and returns a full ISO string, so +2 hours across a DST change is two hours later; a bare YYYY-MM-DD starts from local midnight. `addHoursToIsoDate("2024-01-15T10:00:00.000Z", 3) // "2024-01-15T13:00:00.000Z"`
- **`addHoursToMillis(millis, hours)`** — Adds exact hours to a millis timestamp. `addHoursToMillis(Date.UTC(2024, 0, 15, 10), 3) // 1705323600000`
- **`addMinutesToDate(date, minutes)`** — Adds exact minutes to a Date — elapsed time, so the result is right across a DST change, and a fraction counts (1.5 is 90 seconds). `addMinutesToDate(new Date("2024-01-15T10:00:00Z"), 30).toISOString() // "2024-01-15T10:30:00.000Z"`
- **`addMinutesToIsoDate(isoString, minutes)`** — Adds exact minutes to an ISO string and returns a full ISO string, so the result is right across a DST change; a bare YYYY-MM-DD starts from local midnight. `addMinutesToIsoDate("2024-01-15T10:00:00.000Z", 30) // "2024-01-15T10:30:00.000Z"`
- **`addMinutesToMillis(millis, minutes)`** — Adds exact minutes to a millis timestamp. `addMinutesToMillis(Date.UTC(2024, 0, 15, 10), 30) // 1705314600000`
- **`addMonthsToDate(date, months)`** — Adds months, clamping to the last day when the target month is shorter — Jan 31 + 1 month is Feb 29/28, not Mar 2/3 the way a raw `setMonth` overflows. `addMonthsToDate(new Date(2024, 0, 31), 1).toDateString() // "Thu Feb 29 2024"`
- **`addMonthsToIsoDate(isoString, months, options)`** — Adds calendar months to an ISO string, clamping to the target month's last day (Jan 31 + 1 month is Feb 29). `addMonthsToIsoDate("2024-01-31T17:00:00.000Z", 1, { timeZone: "America/New_York" }) // "2024-02-29T17:00:00.000Z"`
- **`addMonthsToMillis(millis, months, options)`** — Adds calendar months to a millis timestamp, clamping to the target month's last day (Jan 31 + 1 month is Feb 29). `addMonthsToMillis(Date.UTC(2024, 0, 31, 12), 1, { timeZone: "UTC" }) // 1709208000000`
- **`addYearsToDate(date, years)`** — Adds years, clamping Feb 29 to Feb 28 in a non-leap target year rather than overflowing to Mar 1. `addYearsToDate(new Date(2024, 1, 29), 1).toDateString() // "Fri Feb 28 2025"`
- **`addYearsToIsoDate(isoString, years, options)`** — Adds calendar years to an ISO string, clamping Feb 29 to Feb 28 in a non-leap target year. `addYearsToIsoDate("2024-02-29T12:00:00.000Z", 1, { timeZone: "UTC" }) // "2025-02-28T12:00:00.000Z"`
- **`addYearsToMillis(millis, years, options)`** — Adds calendar years to a millis timestamp, clamping Feb 29 to Feb 28 in a non-leap target year. `addYearsToMillis(Date.UTC(2024, 1, 29, 12), 1, { timeZone: "UTC" }) // 1740744000000`
- **`compareDates(dateA, dateB)`** — Comparator for sorting Dates — `dates.sort(compareDates)` ascends. `compareDates(new Date(2024, 1, 1), new Date(2024, 0, 1)) // 1`
- **`compareIsoDates(isoA, isoB)`** — Comparator for ISO strings — -1, 0 or 1, so `isoStrings.sort(compareIsoDates)` ascends. `compareIsoDates("2024-01-15", "2024-01-16") // -1`
- **`convertDateToIsoString(date)`** — Converts a Date to a full ISO 8601 string in UTC. `convertDateToIsoString(new Date(Date.UTC(2024, 0, 15, 10, 30))) // "2024-01-15T10:30:00.000Z"`
- **`convertDateToMillis(date)`** — Converts a Date to milliseconds since the Unix epoch. `convertDateToMillis(new Date(Date.UTC(2024, 0, 15))) // 1705276800000`
- **`convertIsoStringToDate(isoString)`** — Converts an ISO 8601 string — extended or basic, including week and ordinal dates — to a Date: a date with no time, or a time with no offset, is local time; a Z or offset gives that exact instant. `convertIsoStringToDate("2024-01-15T10:30:00.000Z")?.getTime() // 1705314600000`
- **`convertIsoStringToMillis(isoString)`** — Converts an ISO 8601 string to Unix milliseconds, reading it exactly as `convertIsoStringToDate` does: a bare YYYY-MM-DD is local midnight. `convertIsoStringToMillis("1970-01-01T00:00:01.000Z") // 1000`
- **`convertMillisToDate(millis)`** — Converts milliseconds since the Unix epoch to a Date. `convertMillisToDate(1705276800000).toISOString() // "2024-01-15T00:00:00.000Z"`
- **`convertMillisToIsoString(millis)`** — Converts milliseconds since the Unix epoch to a full ISO 8601 string in UTC. `convertMillisToIsoString(1705276800000) // "2024-01-15T00:00:00.000Z"`
- **`createDateFromComponents(components)`** — Creates a local-midnight Date from a year, a 1-indexed month and a day; out-of-range days roll over as they do in `Date` (day 0 is the previous month's last). `createDateFromComponents({ year: 2024, month: 1, day: 15 }).toDateString() // "Mon Jan 15 2024"`
- **`extractDateFromIsoString(isoString)`** — The date part of an ISO string as written, before the `T` or space — no time zone conversion. `extractDateFromIsoString("2024-01-15T10:30:00.000Z") // "2024-01-15"`
- **`extractTimeFromIsoString(isoString)`** — The time part of an ISO string as written, after the `T` or space and with any offset — no time zone conversion. `extractTimeFromIsoString("2024-01-15T10:30:00.000Z") // "10:30:00.000Z"`
- **`formatDateToDateTimeLocal(date, options)`** — The `<input type="datetime-local">` value ("2026-03-08T14:30") for an instant on an IANA zone's wall clock — the inverse of `parseDateTimeLocal`. `formatDateToDateTimeLocal(new Date("2026-03-08T13:30:00Z"), { timeZone: "Africa/Lagos" }) // "2026-03-08T14:30"`
- **`formatDateToIsoDate(date, options)`** — The calendar date of an instant as YYYY-MM-DD — in the runtime's local zone, or in `timeZone` when given, which a server needs because its own zone is usually UTC. `formatDateToIsoDate(new Date("2026-03-08T23:30:00Z"), { timeZone: "Africa/Lagos" }) // "2026-03-09"`
- **`formatDateToReadableDateTime(date, options)`** — A localized long date with the time — "January 15, 2024 at 3:30 PM" in en-US. `formatDateToReadableDateTime(new Date(2024, 0, 15, 15, 30), { locale: "en-US" }) // "January 15, 2024 at 3:30 PM"`
- **`formatDateToReadableDate(date, options)`** — A localized long date — "January 15, 2024" in en-US. `formatDateToReadableDate(new Date(2024, 0, 15), { locale: "en-US" }) // "January 15, 2024"`
- **`formatDateToRelativeShort(date, options)`** — Compact relative time for tight UI — "5m ago", "2h ago", "in 3d", or "now" within half a second — through `Intl.RelativeTimeFormat`'s narrow style. `formatDateToRelativeShort(new Date(Date.now() - 300_000)) // "5m ago"`
- **`formatDateToRelative(date, options)`** — Localized relative time through `Intl.RelativeTimeFormat` — "2 hours ago", "in 3 days", "yesterday", "now". `formatDateToRelative(new Date(Date.now() - 3_600_000), { locale: "en" }) // "1 hour ago"`
- **`formatDateToShortDate(date, options)`** — A localized numeric date — "1/15/24" in en-US, "15/01/24" in en-GB. `formatDateToShortDate(new Date(2024, 0, 15), { locale: "en-US" }) // "1/15/24"`
- **`formatIsoToOrdinalDate(isoString, options)`** — An ISO string as an ordinal date — "22nd Jun, 2023" — for no `locale` or an English one; any other locale gets Intl's day, short month and year ("22. `formatIsoToOrdinalDate("2023-06-22") // "22nd Jun, 2023"`
- **`formatIsoToReadableDateTime(isoString, options)`** — An ISO string as a localized date and time — "January 15, 2024 at 10:30 AM" in en-US. `formatIsoToReadableDateTime("2024-01-15T10:30:00", { locale: "en-US" }) // "January 15, 2024 at 10:30 AM"`
- **`formatIsoToReadableDate(isoString, options)`** — An ISO string as a localized long date — "January 15, 2024" in en-US. `formatIsoToReadableDate("2024-01-15", { locale: "en-US" }) // "January 15, 2024"`
- **`formatIsoToRelativeShort(isoString, options)`** — An ISO string as compact relative time — "5m ago", "in 3d", or "now" within half a second — through `formatDateToRelativeShort`. `formatIsoToRelativeShort(new Date(Date.now() - 300_000).toISOString()) // "5m ago"`
- **`formatIsoToRelative(isoString, options)`** — An ISO string as localized relative time — "2 hours ago", "in 3 days", "yesterday" — through `formatDateToRelative`, so the two never drift apart. `formatIsoToRelative(new Date(Date.now() - 7_200_000).toISOString(), { locale: "en" }) // "2 hours ago"`
- **`formatIsoToShortDate(isoString, options)`** — An ISO string as a localized numeric date — "1/15/24" in en-US. `formatIsoToShortDate("2024-01-15", { locale: "en-US" }) // "1/15/24"`
- **`formatMillisToIsoDate(millis, options)`** — The calendar date of a millis timestamp as YYYY-MM-DD — in the runtime's local time zone, or in `timeZone` when given; never the UTC date by accident. `formatMillisToIsoDate(Date.UTC(2026, 2, 8, 23, 30), { timeZone: "Africa/Lagos" }) // "2026-03-09"`
- **`formatMillisToReadableDateTime(millis, options)`** — A millis timestamp as a localized date and time — "January 15, 2024 at 3:30 PM" in en-US. `formatMillisToReadableDateTime(1705332600000, { locale: "en-US", timeZone: "UTC" }) // "January 15, 2024 at 3:30 PM"`
- **`formatMillisToReadableDate(millis, options)`** — A millis timestamp as a localized long date — "January 15, 2024" in en-US. `formatMillisToReadableDate(1705320000000, { locale: "en-US", timeZone: "UTC" }) // "January 15, 2024"`
- **`formatMillisToRelativeShort(millis, options)`** — A millis timestamp as compact relative time — "5m ago", "in 3d", or "now" within half a second — through `formatDateToRelativeShort`. `formatMillisToRelativeShort(Date.now() - 300_000) // "5m ago"`
- **`formatMillisToRelative(millis, options)`** — A millis timestamp as localized relative time — "2 hours ago", "in 3 days". `formatMillisToRelative(Date.now() - 7_200_000, { locale: "en" }) // "2 hours ago"`
- **`formatMillisToShortDate(millis, options)`** — A millis timestamp as a localized numeric date — "1/15/24" in en-US. `formatMillisToShortDate(1705320000000, { locale: "en-US", timeZone: "UTC" }) // "1/15/24"`
- **`getCurrentDate()`** — Now, as a new Date — completes the trio with `getCurrentIsoString` and `getCurrentMillis`, so code written against this package stays in one vocabulary. `getCurrentDate().toISOString() // "2026-12-07T10:30:00.000Z"`
- **`getCurrentIsoString()`** — Now, as a full ISO 8601 string in UTC. `getCurrentIsoString() // "2026-12-07T10:30:00.000Z"`
- **`getCurrentMillis()`** — Now, as milliseconds since the Unix epoch. `getCurrentMillis() // 1796639400000`
- **`getCurrentYear()`** — The current full year, evaluated when called — never cache it in a module-level constant, which goes stale in any process that crosses New Year. `getCurrentYear() // 2026`
- **`getDaysBetweenDates(dateA, dateB)`** — Whole local calendar days between two dates, always positive. `getDaysBetweenDates(new Date(2024, 0, 1), new Date(2024, 0, 15)) // 14`
- **`getDaysBetweenIsoDates(isoA, isoB)`** — Whole local calendar days between two ISO strings, always positive; a bare YYYY-MM-DD is that calendar day, and the time of day never adds a partial day. `getDaysBetweenIsoDates("2024-01-15", "2024-01-20") // 5`
- **`getEndOfDayMillis(millis, options)`** — The last instant (23:59:59.999) of the calendar day holding a millis timestamp, in the runtime's local time zone or in `timeZone` when given. `getEndOfDayMillis(1705332600000, { timeZone: "UTC" }) // 1705363199999`
- **`getEndOfDay(date)`** — A new Date at the end (23:59:59.999) of the local calendar day holding `date`. `getEndOfDay(new Date(2024, 0, 15, 15, 30)).toString().slice(0, 24) // "Mon Jan 15 2024 23:59:59"`
- **`getEndOfMonthMillis(millis, options)`** — The last instant (23:59:59.999 on the last day) of the month holding a millis timestamp, in the runtime's local time zone or in `timeZone` when given. `getEndOfMonthMillis(1705276800000, { timeZone: "UTC" }) // 1706745599999`
- **`getEndOfMonth(date)`** — A new Date at the end (the last day, 23:59:59.999) of the local calendar month holding `date`. `getEndOfMonth(new Date(2024, 1, 15)).toDateString() // "Thu Feb 29 2024"`
- **`getEndOfTodayMillis(options)`** — The last instant (23:59:59.999) of today in the runtime's local time zone, or in `timeZone` when given — a server usually runs in UTC. `new Date(getEndOfTodayMillis({ timeZone: "UTC" })).toISOString().slice(11) // "23:59:59.999Z"`
- **`getMillisDifference(startMillis, endMillis, options)`** — The absolute difference between two millis timestamps in whole `unit`s (default `"milliseconds"`), floored, so 36 hours is 1 day. `getMillisDifference(1705276800000, 1705708800000, { unit: "days" }) // 5`
- **`getNextWeekdayDate(weekday, from = new Date())`** — The next date falling on a weekday (0 = Sunday … 6 = Saturday), on or after `from` (now by default), keeping `from`'s time of day. `getNextWeekdayDate(5, new Date(2024, 0, 15)).toDateString() // "Fri Jan 19 2024"`
- **`getStartOfDayMillis(millis, options)`** — The first instant (00:00:00.000) of the calendar day holding a millis timestamp, in the runtime's local time zone or in `timeZone` when given. `getStartOfDayMillis(1705332600000, { timeZone: "UTC" }) // 1705276800000`
- **`getStartOfDay(date)`** — A new Date at the start (00:00:00.000) of the local calendar day holding `date`. `getStartOfDay(new Date(2024, 0, 15, 15, 30)).toString().slice(0, 24) // "Mon Jan 15 2024 00:00:00"`
- **`getStartOfMonthMillis(millis, options)`** — The first instant of the month holding a millis timestamp, in the runtime's local time zone or in `timeZone` when given, so a server and a browser agree. `getStartOfMonthMillis(1705276800000, { timeZone: "UTC" }) // 1704067200000`
- **`getStartOfMonth(date)`** — A new Date at the start (the 1st, 00:00:00.000) of the local calendar month holding `date`. `getStartOfMonth(new Date(2024, 0, 15)).toDateString() // "Mon Jan 01 2024"`
- **`getStartOfTodayMillis(options)`** — The first instant of today in the runtime's local time zone, or in `timeZone` when given — a server usually runs in UTC. `new Date(getStartOfTodayMillis({ timeZone: "UTC" })).toISOString().slice(11) // "00:00:00.000Z"`
- **`getTimeZoneOffsetInMinutes(date, timeZone)`** — How far an IANA time zone's wall clock is ahead of UTC at an instant, in minutes: `60` for Africa/Lagos, `-300` for America/New_York in winter and `-240` in summer. `getTimeZoneOffsetInMinutes(new Date("2026-01-15T12:00:00Z"), "America/New_York") // -300`
- **`getTodayIsoDate(options)`** — Today's calendar date as YYYY-MM-DD in the runtime's local time zone, or in `timeZone` when given — never the UTC date, which is a different day for part of every evening or morning. `getTodayIsoDate({ timeZone: "Africa/Lagos" }) // "2026-12-07"`
- **`isDateInFuture(date)`** — Checks whether a date is strictly in the future; `false` for an Invalid Date or `null`. `isDateInFuture(new Date("2030-01-01T00:00:00Z")) // true`
- **`isDateInPast(date)`** — Checks whether a date is strictly in the past; `false` for an Invalid Date or `null`. `isDateInPast(new Date("2020-01-01T00:00:00Z")) // true`
- **`isDateToday(date, options)`** — Checks whether a date falls on today's calendar day in the runtime's local time zone, or in `timeZone` when given, so a server and a browser agree. `isDateToday(new Date()) // true`
- **`isIsoDateAfter(isoA, isoB)`** — Checks whether one ISO string is strictly after another; a bare YYYY-MM-DD means local midnight. `isIsoDateAfter("2024-01-16", "2024-01-15") // true`
- **`isIsoDateBefore(isoA, isoB)`** — Checks whether one ISO string is strictly before another; a bare YYYY-MM-DD means local midnight. `isIsoDateBefore("2024-01-15", "2024-01-16") // true`
- **`isIsoDateInFuture(isoString)`** — Checks whether an ISO string is strictly after now; a bare YYYY-MM-DD means local midnight. `isIsoDateInFuture("2030-01-15T00:00:00.000Z") // true`
- **`isIsoDateInPast(isoString)`** — Checks whether an ISO string is strictly before now; a bare YYYY-MM-DD means local midnight. `isIsoDateInPast("2020-01-15T00:00:00.000Z") // true`
- **`isIsoDateToday(isoString, options)`** — Checks whether an ISO string falls on today's calendar day in the runtime's local time zone, or in `timeZone` when given (a string with no offset is then read there too). `isIsoDateToday(getTodayIsoDate()) // true`
- **`isMillisInFuture(millis)`** — Checks whether a millis timestamp is strictly in the future; `false` for `null`, `NaN` or millis beyond a Date's range. `isMillisInFuture(Date.UTC(2030, 0, 1)) // true`
- **`isMillisInPast(millis)`** — Checks whether a millis timestamp is strictly in the past; `false` for `null`, `NaN` or millis beyond a Date's range. `isMillisInPast(Date.UTC(2020, 0, 1)) // true`
- **`isMillisToday(millis, options)`** — Checks whether a millis timestamp falls on today's calendar day in the runtime's local time zone, or in `timeZone` when given. `isMillisToday(Date.now(), { timeZone: "Africa/Lagos" }) // true`
- **`isValidDate(date)`** — Checks for a Date holding a real instant — `false` for an Invalid Date, `null` and anything that isn't a Date. `isValidDate(new Date("invalid")) // false`
- **`isValidIsoDateTime(str)`** — Checks for a real ISO 8601 date-time — any ISO date, a "T" and a time, with an optional Z or offset. `isValidIsoDateTime("2024-01-15T10:30:00.000Z") // true`
- **`isValidIsoDate(str)`** — Checks for a real calendar date written as YYYY-MM-DD, rejecting impossible ones like 2024-02-31, date-times and `null`. `isValidIsoDate("2024-02-29") // true`
- **`isValidMillis(value)`** — Checks for a millis timestamp a Date can hold — a finite number within ±8.64e15, so times before 1970 count. `isValidMillis(1705276800000) // true`
- **`MILLIS_PER_SECOND`** — Milliseconds in one second.
- **`MILLIS_PER_MINUTE`** — Milliseconds in one minute.
- **`MILLIS_PER_HOUR`** — Milliseconds in one hour.
- **`MILLIS_PER_DAY`** — Milliseconds in one day.
- **`MILLIS_PER_WEEK`** — Milliseconds in one week.
- **`parseDateTimeLocal(value, options)`** — Reads a `datetime-local` value ("2026-03-08T14:30") as wall-clock time in an IANA `timeZone` and returns that instant. `parseDateTimeLocal("2026-03-08T14:30", { timeZone: "Africa/Lagos" })?.toISOString() // "2026-03-08T13:30:00.000Z"`
- **`subtractDaysFromDate(date, days)`** — Subtracts calendar days from a Date on the runtime's local calendar, keeping the time of day across DST; a fraction then subtracts that share of 24 hours. `subtractDaysFromDate(new Date(2024, 0, 15), 5).toDateString() // "Wed Jan 10 2024"`
- **`subtractDaysFromIsoDate(isoString, days, options)`** — Subtracts calendar days from an ISO string, keeping the time of day; a fraction then subtracts that share of 24 hours. `subtractDaysFromIsoDate("2024-01-15T12:00:00.000Z", 5) // "2024-01-10T12:00:00.000Z"`
- **`subtractDaysFromMillis(millis, days, options)`** — Subtracts days from a millis timestamp. `subtractDaysFromMillis(Date.UTC(2024, 0, 15), 5) // 1704844800000`
- **`subtractHoursFromDate(date, hours)`** — Subtracts exact hours from a Date, so the result is right across a DST change. `subtractHoursFromDate(new Date("2024-01-15T10:00:00Z"), 2).toISOString() // "2024-01-15T08:00:00.000Z"`
- **`subtractHoursFromIsoDate(isoString, hours)`** — Subtracts exact hours from an ISO string and returns a full ISO string, so the result is right across a DST change; `""` for a string that isn't ISO or `null`. `subtractHoursFromIsoDate("2024-01-15T10:00:00.000Z", 2) // "2024-01-15T08:00:00.000Z"`
- **`subtractHoursFromMillis(millis, hours)`** — Subtracts exact hours from a millis timestamp. `subtractHoursFromMillis(Date.UTC(2024, 0, 15, 10), 2) // 1705305600000`
- **`subtractMinutesFromDate(date, minutes)`** — Subtracts exact minutes from a Date, so the result is right across a DST change. `subtractMinutesFromDate(new Date("2024-01-15T10:30:00Z"), 20).toISOString() // "2024-01-15T10:10:00.000Z"`
- **`subtractMinutesFromIsoDate(isoString, minutes)`** — Subtracts exact minutes from an ISO string and returns a full ISO string, so the result is right across a DST change; `""` for a string that isn't ISO or `null`. `subtractMinutesFromIsoDate("2024-01-15T10:30:00.000Z", 20) // "2024-01-15T10:10:00.000Z"`
- **`subtractMinutesFromMillis(millis, minutes)`** — Subtracts exact minutes from a millis timestamp. `subtractMinutesFromMillis(Date.UTC(2024, 0, 15, 10, 30), 20) // 1705313400000`
- **`subtractMonthsFromDate(date, months)`** — Subtracts calendar months from a Date, clamping to the last day when the target month is shorter. `subtractMonthsFromDate(new Date(2024, 2, 31), 1).toDateString() // "Thu Feb 29 2024"`
- **`subtractMonthsFromIsoDate(isoString, months, options)`** — Subtracts calendar months from an ISO string, clamping to the target month's last day (Mar 31 − 1 month is Feb 29). `subtractMonthsFromIsoDate("2024-03-31T12:00:00.000Z", 1, { timeZone: "UTC" }) // "2024-02-29T12:00:00.000Z"`
- **`subtractMonthsFromMillis(millis, months, options)`** — Subtracts calendar months from a millis timestamp, clamping to the target month's last day (Mar 31 − 1 month is Feb 29). `subtractMonthsFromMillis(Date.UTC(2024, 2, 31, 12), 1, { timeZone: "UTC" }) // 1709208000000`
- **`subtractYearsFromDate(date, years)`** — Subtracts calendar years from a Date, clamping Feb 29 to Feb 28 in a non-leap target year. `subtractYearsFromDate(new Date(2024, 1, 29), 1).toDateString() // "Tue Feb 28 2023"`
- **`subtractYearsFromIsoDate(isoString, years, options)`** — Subtracts calendar years from an ISO string, clamping Feb 29 to Feb 28 in a non-leap target year. `subtractYearsFromIsoDate("2024-02-29T12:00:00.000Z", 1, { timeZone: "UTC" }) // "2023-02-28T12:00:00.000Z"`
- **`subtractYearsFromMillis(millis, years, options)`** — Subtracts calendar years from a millis timestamp, clamping Feb 29 to Feb 28 in a non-leap target year. `subtractYearsFromMillis(Date.UTC(2024, 1, 29, 12), 1, { timeZone: "UTC" }) // 1677585600000`

Types: `AddDaysToIsoDateOptions`, `AddDaysToMillisOptions`, `AddMonthsToIsoDateOptions`, `AddMonthsToMillisOptions`, `AddYearsToIsoDateOptions`, `AddYearsToMillisOptions`, `CreateDateFromComponentsOptions`, `FormatDateToDateTimeLocalOptions`, `FormatDateToIsoDateOptions`, `FormatDateToReadableDateTimeOptions`, `FormatDateToReadableDateOptions`, `FormatDateToRelativeShortOptions`, `FormatDateToRelativeOptions`, `FormatDateToShortDateOptions`, `FormatIsoToOrdinalDateOptions`, `FormatIsoToReadableDateTimeOptions`, `FormatIsoToReadableDateOptions`, `FormatIsoToRelativeShortOptions`, `FormatIsoToRelativeOptions`, `FormatIsoToShortDateOptions`, `FormatMillisToIsoDateOptions`, `FormatMillisToReadableDateTimeOptions`, `FormatMillisToReadableDateOptions`, `FormatMillisToRelativeShortOptions`, `FormatMillisToRelativeOptions`, `FormatMillisToShortDateOptions`, `GetEndOfDayMillisOptions`, `GetEndOfMonthMillisOptions`, `GetEndOfTodayMillisOptions`, `GetMillisDifferenceOptions`, `GetStartOfDayMillisOptions`, `GetStartOfMonthMillisOptions`, `GetStartOfTodayMillisOptions`, `GetTodayIsoDateOptions`, `IsDateTodayOptions`, `IsIsoDateTodayOptions`, `IsMillisTodayOptions`, `ValidDate`, `ValidMillis`, `ParseDateTimeLocalOptions`, `SubtractDaysFromIsoDateOptions`, `SubtractDaysFromMillisOptions`, `SubtractMonthsFromIsoDateOptions`, `SubtractMonthsFromMillisOptions`, `SubtractYearsFromIsoDateOptions`, `SubtractYearsFromMillisOptions`

</details>

#### `error`

```ts
catch (error) {
  toast.error(formatError(error, { messageForCode: (c) => AUTH_MESSAGES[c] }));
  if (hasErrorStatusCode(error, 429)) await waitForMillis((getErrorRetryAfterSeconds(error) ?? 1) * 1000);
}
```

<details>
<summary>All 10 exports</summary>

- **`formatAuthError(error, options)`** — Like `formatError`, but unwraps `response.data.error` first: auth providers wrap the real error there, and the envelope's "Request failed with status 400" is never the one to show. `formatAuthError({ response: { status: 400, data: { error: "invalid_grant" } } }, { messageForCode: (code) => (code === "invalid_grant" ? "Your session expired" : undefined) }) // "Your session expired"`
- **`formatError(error, options)`** — One displayable string from an error of any shape: HTTP-like (`response.data.message`), Firebase-shaped, an `Error` or a bare string. `formatError({ name: "FirebaseError", code: "auth/wrong-password", message: "Firebase: Error" }, { messageForCode: (code) => (code === "auth/wrong-password" ? "Incorrect password" : undefined) }) // "Incorrect password"`
- **`getErrorMessage(error, options)`** — A displayable message from an unknown error, drilling into `response.data.{message,error,errors}` when present. `getErrorMessage({ status: 404, response: { data: { message: "Event not found" } } }) // "Event not found"`
- **`getErrorRetryAfterSeconds(error)`** — The Retry-After delay of a 429 response in whole seconds, from the header (seconds or an HTTP date; a fetch `Headers` or a plain object in any casing), then a structured `response.data.error.details.retryAfter`. `getErrorRetryAfterSeconds({ response: { status: 429, headers: { "retry-after": "30" } } }) // 30`
- **`getErrorStatusCode(error)`** — Reads the HTTP status from an error, preferring `response.status` over `status`; `undefined` for anything else. `getErrorStatusCode({ status: 400, response: { status: 404 } }) // 404`
- **`hasErrorStatusCode(error, statusCode)`** — Checks whether an error carries a specific HTTP status, read as `getErrorStatusCode` does; never throws. `hasErrorStatusCode({ response: { status: 429 } }, 429) // true`
- **`isError(value)`** — Narrows an unknown value to `Error` via `instanceof`; `false` rather than an exception for a revoked proxy. `isError(new TypeError("oops")) // true`
- **`isFetchNetworkError(error)`** — Whether an error is `fetch` failing to get any response — offline, DNS failure, connection refused or dropped — across Chrome, Firefox, Safari, Node, Deno, Bun and Cloudflare Workers, which each word it differently. `isFetchNetworkError(new TypeError("Failed to fetch")) // true`
- **`isHttpError(error)`** — Narrows an unknown value to an HTTP-shaped error: an `isAxiosError` flag, or an HTTP status (a whole number from 100 to 599) in `status` or `response.status`. `isHttpError({ response: { status: 404 } }) // true`
- **`isMaintenanceError(error, options)`** — Whether an error means the platform is deliberately down, so an error boundary can show the maintenance page: its `code` equals `code` ("PLATFORM_MAINTENANCE"), or its message contains `messageIncludes` ("scheduled maintenance", any case) where a framework keeps messages. `isMaintenanceError({ code: "PLATFORM_MAINTENANCE" }) // true`

Types: `ErrorMessageResolver`, `FormatErrorOptions`, `GetErrorMessageOptions`, `HttpErrorLike`, `IsMaintenanceErrorOptions`

</details>

#### `firestore`

```ts
const date = parseFirestoreTimestampToDate(doc.createdAt); // any wire/SDK shape, or null
events.sort((a, b) => getFirestoreTimestampSortMillis(a.startsAt) - getFirestoreTimestampSortMillis(b.startsAt));
<input type="datetime-local" value={formatFirestoreTimestampToDateTimeLocal(event.startsAt, { timeZone: "Africa/Lagos" })} />
```

<details>
<summary>All 24 exports</summary>

- **`compareFirestoreTimestamps(a, b)`** — Comparator for sorting any timestamp shapes — -1, 0 or 1, so `docs.sort((a, b) => compareFirestoreTimestamps(a.createdAt, b.createdAt))` ascends. `compareFirestoreTimestamps({ seconds: 1705276800 }, { _seconds: 1705363200 }) // -1`
- **`convertFirestoreTimestampToDate(timestamp)`** — Converts a Timestamp (live or serialized) to a new Date — the typed counterpart of `parseFirestoreTimestampToDate`, for values already known to be timestamps. `convertFirestoreTimestampToDate({ seconds: 1705276800, nanoseconds: 0 }).toISOString() // "2024-01-15T00:00:00.000Z"`
- **`convertFirestoreTimestampToIsoString(timestamp)`** — Converts a Timestamp (live or serialized) to a full ISO 8601 string in UTC, to the millisecond: finer nanoseconds are dropped. `convertFirestoreTimestampToIsoString({ seconds: 1705276800, nanoseconds: 0 }) // "2024-01-15T00:00:00.000Z"`
- **`convertFirestoreTimestampToMillis(timestamp)`** — Converts a Timestamp (live or serialized) to unix milliseconds. `convertFirestoreTimestampToMillis({ seconds: 1705276800, nanoseconds: 0 }) // 1705276800000`
- **`createSerializedFirestoreTimestampFromDate(date)`** — The `{ seconds, nanoseconds }` wire shape for a Date — for fixtures and JSON payloads without the SDK. `createSerializedFirestoreTimestampFromDate(new Date(1705276800000)) // { seconds: 1705276800, nanoseconds: 0 }`
- **`createSerializedFirestoreTimestampFromMillis(millis)`** — The `{ seconds, nanoseconds }` wire shape for a unix-milliseconds moment — for fixtures and JSON payloads without the SDK. `createSerializedFirestoreTimestampFromMillis(1705276800500) // { seconds: 1705276800, nanoseconds: 500000000 }`
- **`createSerializedFirestoreTimestampNow()`** — The `{ seconds, nanoseconds }` wire shape for the current moment. `createSerializedFirestoreTimestampNow() // { seconds: 1796639400, nanoseconds: 0 }`
- **`formatFirestoreTimestampToDateTimeLocal(value, options)`** — Converts any Firestore timestamp representation (or Date, or unix millis) to the `YYYY-MM-DDTHH:mm` value an `<input type="datetime-local">` expects, on `timeZone`'s wall clock. `formatFirestoreTimestampToDateTimeLocal({ _seconds: 1789459200 }, { timeZone: "Africa/Lagos" }) // "2026-09-15T09:00"`
- **`formatFirestoreTimestampToIsoDate(value, options)`** — The calendar date of any timestamp shape as YYYY-MM-DD, in `timeZone` or else the runtime's zone — never the UTC date by accident, so pass the zone on a server. `formatFirestoreTimestampToIsoDate({ _seconds: 1705276800 }, { timeZone: "America/New_York" }) // "2024-01-14"`
- **`formatFirestoreTimestampToOrdinalDate(value, options)`** — An ordinal date ("22nd Jun, 2023") from any timestamp shape, on `timeZone`'s calendar or else the runtime's, through `formatIsoToOrdinalDate`: no `locale` or an English one keeps the suffixes, any other gets Intl's day, short month and year ("22. `formatFirestoreTimestampToOrdinalDate({ _seconds: 1705276800 }, { timeZone: "UTC" }) // "15th Jan, 2024"`
- **`formatFirestoreTimestampToReadableDateTime(value, options)`** — A localized long date with the time ("January 15, 2024 at 3:30 PM" in en-US) from any timestamp shape, on `timeZone`'s clock or else the runtime's — pass the zone on a server. `formatFirestoreTimestampToReadableDateTime({ _seconds: 1705276800 }, { locale: "en-US", timeZone: "UTC" }) // "January 15, 2024 at 12:00 AM"`
- **`formatFirestoreTimestampToReadableDate(value, options)`** — A localized long date ("January 15, 2024" in en-US) from any timestamp shape, on `timeZone`'s calendar or else the runtime's — pass the zone on a server. `formatFirestoreTimestampToReadableDate({ _seconds: 1705276800 }, { locale: "en-US", timeZone: "UTC" }) // "January 15, 2024"`
- **`formatFirestoreTimestampToRelativeShort(value, options)`** — Compact relative time for tight UI ("5m ago", "in 3d", "now") from any timestamp shape, through `formatDateToRelativeShort`. `formatFirestoreTimestampToRelativeShort({ seconds: Math.floor(Date.now() / 1000) - 300 }) // "5m ago"`
- **`formatFirestoreTimestampToRelative(value, options)`** — Localized relative time ("2 hours ago", "in 3 days") from any timestamp shape, through `formatDateToRelative`. `formatFirestoreTimestampToRelative({ seconds: Math.floor(Date.now() / 1000) - 7200 }, { locale: "en" }) // "2 hours ago"`
- **`formatFirestoreTimestampToShortDate(value, options)`** — A localized numeric date ("1/15/24" in en-US) from any timestamp shape, on `timeZone`'s calendar or else the runtime's — pass the zone on a server. `formatFirestoreTimestampToShortDate({ _seconds: 1705276800 }, { locale: "en-US", timeZone: "UTC" }) // "1/15/24"`
- **`formatFirestoreTimestampToTime(value, options)`** — The HH:MM:SS time of any timestamp shape on `timeZone`'s 24-hour clock, or else the runtime's — pass the zone on a server. `formatFirestoreTimestampToTime({ _seconds: 1705332645 }, { timeZone: "UTC" }) // "15:30:45"`
- **`getFirestoreTimestampSortMillis(value)`** — Unix milliseconds from any timestamp shape `parseFirestoreTimestampToDate` reads, with `0` for anything else — a deliberate "very old" sentinel, so a `(a, b) => a - b` sort never sees `NaN`. `getFirestoreTimestampSortMillis({ _seconds: 1705276800 }) // 1705276800000`
- **`isFirestoreTimestampInFuture(value)`** — Whether any timestamp shape is strictly in the future. `isFirestoreTimestampInFuture({ seconds: 1893456000 }) // true`
- **`isFirestoreTimestampInPast(value)`** — Whether any timestamp shape is strictly in the past. `isFirestoreTimestampInPast({ seconds: 1705276800 }) // true`
- **`isFirestoreTimestampToday(value, options)`** — Whether any timestamp shape falls on today's calendar day in the runtime's local time zone, or in `timeZone` when given — pass the zone on a server. `isFirestoreTimestampToday({ seconds: Math.floor(Date.now() / 1000) }) // true`
- **`isFirestoreTimestamp(value)`** — Whether a value is a live Firestore Timestamp: numeric `seconds` and `nanoseconds` plus `toDate` and `toMillis` methods. `isFirestoreTimestamp({ seconds: 0, nanoseconds: 0, toDate: () => new Date(0), toMillis: () => 0 }) // true`
- **`isSerializedFirestoreTimestamp(value)`** — Whether a value is the serialized wire shape of a Firestore Timestamp: finite `seconds` (or `_seconds`), nanoseconds absent or a number from 0 to under 1e9, and no `toDate` method — a live Timestamp is `isFirestoreTimestamp`'s. `isSerializedFirestoreTimestamp({ _seconds: 1705276800, _nanoseconds: 0 }) // true`
- **`isValidFirestoreTimestampInput(value)`** — Whether a value is anything `parseFirestoreTimestampToDate` can turn into a Date — a live Timestamp, a serialized shape, a Date, unix milliseconds or an ISO date-time with a Z or offset. `isValidFirestoreTimestampInput({ seconds: 1705276800 }) // true`
- **`parseFirestoreTimestampToDate(value)`** — Parses any Firestore timestamp representation into a new Date: a Timestamp or `{ seconds, nanoseconds }`, the `{ _seconds, _nanoseconds }` REST shape, a valid Date (copied), unix milliseconds, or an ISO date-time with a Z or offset. `parseFirestoreTimestampToDate({ _seconds: 1705276800, _nanoseconds: 0 })?.toISOString() // "2024-01-15T00:00:00.000Z"`

Types: `FirestoreTimestampInput`, `FormatFirestoreTimestampToDateTimeLocalOptions`, `FormatFirestoreTimestampToIsoDateOptions`, `FormatFirestoreTimestampToOrdinalDateOptions`, `FormatFirestoreTimestampToReadableDateTimeOptions`, `FormatFirestoreTimestampToReadableDateOptions`, `FormatFirestoreTimestampToRelativeShortOptions`, `FormatFirestoreTimestampToRelativeOptions`, `FormatFirestoreTimestampToShortDateOptions`, `FormatFirestoreTimestampToTimeOptions`, `IsFirestoreTimestampTodayOptions`, `SerializedFirestoreTimestamp`

</details>

#### `form`

```ts
const message = findFirstErrorMessage(form.formState.errors); // works at any depth
const email = getFormDataString(formData, "email"); // undefined when blank or a file
```

<details>
<summary>All 3 exports</summary>

- **`findFirstErrorMessage(tree)`** — Walks a nested form-errors tree and returns the first non-empty leaf `message` string. `findFirstErrorMessage({ venue: { name: { message: "Venue name is required" } } }) // "Venue name is required"`
- **`getFormDataFile(formData, name)`** — A file field from submitted `FormData`, or `undefined` when none was chosen. `getFormDataFile(new FormData(), "avatar") // undefined`
- **`getFormDataString(formData, name, options)`** — A text field from submitted `FormData`, trimmed, or `undefined` when it is missing, blank or a file — browsers send `""` for every untouched input. `getFormDataString(new FormData(), "email") // undefined`

Types: `GetFormDataStringOptions`

</details>

#### `number`

```ts
formatCompactNumber(followers, { locale: "en-US" }); // "1.5M"
const price = parseStringToNumber(input); // null for "", never 0
```

<details>
<summary>All 23 exports</summary>

- **`calculateNumberFromPercentage(percentage, total)`** — Returns the given percentage of a total, multiplying before dividing so whole results stay whole (`7` per cent of `100` is `7`, not `7.000000000000001`). `calculateNumberFromPercentage(25, 80) // 20`
- **`calculateNumberPercentage(value, total, options)`** — Returns what percentage a value is of a total, rounded half away from zero to 2 decimals by default. `calculateNumberPercentage(1, 3, { decimals: 1 }) // 33.3`
- **`clampNumber(value, options)`** — Clamps a number into an inclusive range. `clampNumber(15, { min: 0, max: 10 }) // 10`
- **`formatCompactNumber(value, options)`** — Compact notation for dashboards — "1.5M", "82K" — via Intl, so it localizes ("150万" under ja-JP) instead of hand-picking English suffixes. `formatCompactNumber(1_500_000, { locale: "en-US" }) // "1.5M"`
- **`formatDecimalInputWithGrouping(raw, options)`** — Groups a decimal-input string with the locale's group and decimal marks and grouping sizes (en-IN gives "12,34,567"), keeping a trailing or bare leading decimal mark so a field stays usable mid-typing. `formatDecimalInputWithGrouping("1234567,8", { locale: "de-DE" }) // "1.234.567,8"`
- **`formatNumberAsOrdinal(value, options)`** — Formats an integer as an ordinal, picking the suffix by the locale's ordinal plural category (`Intl.PluralRules`) from `suffixes`, which default to English ("st", "nd", "rd", "th") and fall back to `other`. `formatNumberAsOrdinal(22) // "22nd"`
- **`formatNumberAsPercent(value, decimals = 1, options)`** — Formats a 0–1 number as an ungrouped percentage string, to one decimal place by default, rounding half away from zero (`0.01005` to 2 places is `"1.01%"`), never as `"-0.0%"`. `formatNumberAsPercent(0.123) // "12.3%"`
- **`formatNumberToDecimal(value, decimals, options)`** — Formats a number with a fixed number of decimal places, ungrouped, rounding half away from zero (`1.005` to 2 places is `"1.01"`), and never as `"-0.00"`. `formatNumberToDecimal(3.14159, 2) // "3.14"`
- **`formatNumberWithGrouping(value, decimals = 0, options)`** — Formats a number with thousands separators and a fixed number of decimals, none by default, rounding half away from zero and never showing `"-0"`. `formatNumberWithGrouping(1234567.891, 2) // "1,234,567.89"`
- **`formatNumberWithLocale(value, options)`** — Formats a number with a locale's separators, passing every other option to `Intl.NumberFormat`. `formatNumberWithLocale(1234567.89, { locale: "de-DE" }) // "1.234.567,89"`
- **`isNumberEven(value)`** — Checks whether a number is an even integer. `isNumberEven(4) // true`
- **`isNumberInRange(value, options)`** — Checks whether a number lies within an inclusive range. `isNumberInRange(5, { min: 1, max: 10 }) // true`
- **`isNumberInteger(value)`** — Checks whether a number is an integer; `NaN`, ±Infinity, `null` and `undefined` are not. `isNumberInteger(5.5) // false`
- **`isNumberNegative(value)`** — Checks whether a number is below zero; `-0`, `NaN`, `null` and `undefined` are not. `isNumberNegative(-5) // true`
- **`isNumberOdd(value)`** — Checks whether a number is an odd integer. `isNumberOdd(5) // true`
- **`isNumberPositive(value)`** — Checks whether a number is above zero; `0`, `NaN`, `null` and `undefined` are not. `isNumberPositive(5) // true`
- **`isNumber(value)`** — Checks whether a value is a finite number, so `NaN`, ±Infinity and numeric strings fail. `isNumber(Number.NaN) // false`
- **`mapNumberToRange(value, options)`** — Maps a number linearly from one range onto another, extrapolating outside the input range rather than clamping; an inverted target range maps in reverse. `mapNumberToRange(5, { fromMin: 0, fromMax: 10, toMin: 0, toMax: 100 }) // 50`
- **`parseStringToNumber(value)`** — Parses a decimal string to a number, or `null` — never a guess. `parseStringToNumber("12.5") // 12.5`
- **`roundNumberToDecimal(value, decimals)`** — Rounds a number to N decimal places, half away from zero, on the decimal it prints as — so `1.005` rounds to `1.01` and `-0.125` to `-0.13`, where `Math.round(x * 100) / 100` gives `1` and `-0.12`. `roundNumberToDecimal(1.005, 2) // 1.01`
- **`roundNumberToNearest(value, step)`** — Rounds a number to the nearest multiple of a step, half away from zero, and returns it at the step's decimal places, so `(0.3, 0.1)` is `0.3`, not `0.30000000000000004`. `roundNumberToNearest(0.7, 0.25) // 0.75`
- **`sanitizeDecimalInput(input, options)`** — Strips a numeric-input string down to ASCII digits and the first decimal mark, written as the locale's ("," for de-DE, so "1.234,5" is "1234,5"). `sanitizeDecimalInput("$1,2.3.4") // "12.34"`
- **`stripNumberLeadingZeros(value)`** — Strips leading zeros from a string of digits, keeping one zero for an all-zero string. `stripNumberLeadingZeros("0045") // "45"`

Types: `CalculateNumberPercentageOptions`, `ClampNumberOptions`, `FormatCompactNumberOptions`, `FormatDecimalInputWithGroupingOptions`, `FormatNumberAsOrdinalOptions`, `FormatNumberAsPercentOptions`, `FormatNumberToDecimalOptions`, `FormatNumberWithGroupingOptions`, `FormatNumberWithLocaleOptions`, `IsNumberInRangeOptions`, `MapNumberToRangeOptions`, `SanitizeDecimalInputOptions`

</details>

#### `random`

```ts
const code = generateReadableCode(); // "K3F7-9TXM", crypto-random, no ambiguous chars
const otp = generateNumericCode(6); // crypto-random too — users redeem these
```

<details>
<summary>All 8 exports</summary>

- **`generateNumericCode(length)`** — A random numeric code — an OTP, a verification code. `generateNumericCode(6) // "482913"`
- **`generateRandomString(length = 8)`** — A random alphanumeric string, `length` (8) characters long. `generateRandomString(8) // "aB3dE9fG"`
- **`generateReadableCode(options)`** — A crypto-random, human-readable code (uppercase letters and digits, no I, L, O, 0 or 1) for share codes and passcodes: `length` (8) characters in groups of `groupSize` (4) joined by `separator` ("-"). `generateReadableCode({ length: 6, groupSize: 3 }) // "K3F-9TX"`
- **`generateTransactionReference(uid)`** — A reference combining the tail of an id with a random suffix — traceable to its owner at a glance, unique enough not to collide. `generateTransactionReference("user12345678") // "12345678-aB3dE9fG"`
- **`generateUuid()`** — A UUID v4 via the runtime's global `crypto.randomUUID` — no library. `generateUuid() // "550e8400-e29b-41d4-a716-446655440000"`
- **`getRandomNumberBetween(min, max)`** — A random integer between `min` and `max`, both inclusive, in either order. `getRandomNumberBetween(1, 6) // 4`
- **`READABLE_CODE_REGEX`** — Matches the default readable-code format `generateReadableCode` produces: two 4-char groups of uppercase letters + digits (ambiguous I, L, O, 0, 1 excluded), dash-separated. `READABLE_CODE_REGEX.test("K3F7-9TXM") // true`
- **`sanitizeReadableCodeInput(raw, options)`** — Cleans what a user types into a code shaped like `generateReadableCode` with the same options: uppercased, characters outside the readable alphabet dropped, capped at `length`, and the separator put back between groups but never after a partial one, so it can run on every keystroke. `sanitizeReadableCodeInput("k3f7 9t") // "K3F7-9T"`

Types: `GenerateReadableCodeOptions`

</details>

#### `request`

```ts
const ip = getClientIpFromHeaders(request.headers, { trustedProxyCount: 1 }); // read from the right, not spoofable
```

<details>
<summary>1 export</summary>

- **`getClientIpFromHeaders(headers, options)`** — The client's IP from request headers, read so a client cannot spoof it: anyone can prepend fake X-Forwarded-For entries, so it counts from the right past your `trustedProxyCount` proxies (1). `getClientIpFromHeaders(new Headers({ "x-forwarded-for": "203.0.113.7, 198.51.100.1" }), { trustedProxyCount: 2 }) // "203.0.113.7"`

Types: `FetchHeaders`, `NodeHeaders`, `HeadersLike`, `GetClientIpFromHeadersOptions`

</details>

#### `string`

```ts
convertStringToKebabCase("v2 Rollout"); // "v2-rollout" — digits stay attached
truncateString(title, 60); // never exceeds 60, ellipsis included
maskString(cardNumber); // "••••••••••••4242"
```

<details>
<summary>All 31 exports</summary>

- **`capitalizeString(value, options)`** — Upper-cases the first character and leaves the rest alone, so "McDonald" stays "McDonald". `capitalizeString("élan") // "Élan"`
- **`convertStringToCamelCase(value)`** — Converts a string to camelCase, keeping digits attached to their word ("v2 rollout" becomes "v2Rollout"). `convertStringToCamelCase("Hello wörld") // "helloWörld"`
- **`convertStringToKebabCase(value)`** — Converts a string to kebab-case, keeping digits attached to their word ("v2 Rollout" becomes "v2-rollout"). `convertStringToKebabCase("getUserIDs") // "get-user-ids"`
- **`convertStringToSnakeCase(value)`** — Converts a string to snake_case, keeping digits attached to their word ("v2 Rollout" becomes "v2_rollout"). `convertStringToSnakeCase("HelloWorld") // "hello_world"`
- **`convertStringToTitleCase(value, options)`** — Title-cases an identifier or phrase word by word: "user.first_name" becomes "User First Name". `convertStringToTitleCase("helloWorld") // "Hello World"`
- **`convertStringToUpperSnakeCase(value)`** — Converts a string to UPPER_SNAKE_CASE in ASCII, the form of an environment variable or a constant. `convertStringToUpperSnakeCase("hello wörld") // "HELLO_WORLD"`
- **`countWordsInString(value, options)`** — Counts the words in a string, including Chinese, Japanese and Thai, which put no spaces between words; 0 for empty or blank input. `countWordsInString("hello world") // 2`
- **`createSlugFromNameAndId(name, id)`** — Builds a `name-id` URL slug that `extractIdFromSlug` and `extractNameFromSlug` can take apart again. `createSlugFromNameAndId("Summer Fête!", "a1b2") // "summer-fete-a1b2"`
- **`createSlugFromString(text, options)`** — A lowercase, hyphenated URL slug from any text: accents folded ("Fête" → "fete"), apostrophes dropped ("Don't" → "dont"), other punctuation runs one hyphen. `createSlugFromString("Summer Fête: Don't Miss It!") // "summer-fete-dont-miss-it"`
- **`decodeBase64Url(value)`** — Decodes a base64url string — base64 with `-`/`_` instead of `+`/`/`, and padding dropped. `decodeBase64Url("eyJhIjoxfQ") // '{"a":1}'`
- **`decodeHtmlEntities(text)`** — Decodes HTML character references back to text: numeric ones (`&#39;`, `&#x2019;`) and the common named ones (`&amp;`, `&nbsp;`, `&mdash;`…). `decodeHtmlEntities("Tom &amp; Jerry&#39;s &mdash; &#x1F600;") // "Tom & Jerry's — 😀"`
- **`encodeBase64Url(value)`** — Encodes a string as base64url — base64 with `-`/`_` instead of `+`/`/` and no padding, the encoding JWT segments and URL-safe tokens use. `encodeBase64Url('{"a":1}') // "eyJhIjoxfQ"`
- **`escapeHtml(text)`** — Escapes `& < > " '` so text can sit inside HTML element content or a quoted attribute value without changing the markup. `escapeHtml("<b>Tom & Jerry's</b>") // "&lt;b&gt;Tom &amp; Jerry&#39;s&lt;/b&gt;"`
- **`extractIdFromSlug(slug)`** — Returns the id from a `name-id` slug — a trailing UUID whole, otherwise the URL-decoded segment after the last hyphen. `extractIdFromSlug("summer-fete-a1b2") // "a1b2"`
- **`extractNameFromSlug(slug)`** — Returns the name from a `name-id` slug — everything before the id, URL-decoded, with hyphens turned into spaces. `extractNameFromSlug("summer-fete-a1b2") // "summer fete"`
- **`extractSocialUsername(value)`** — Pulls a handle out of whatever a user pasted into a "social link" field — a profile URL, a bare `@handle`, or the handle alone. `extractSocialUsername("https://instagram.com/timonwa/") // "timonwa"`
- **`extractUuidFromPath(path)`** — Pulls the first UUID out of a path, URL or storage key, wherever it sits, in its original case. `extractUuidFromPath("/f/3f2504e0-4f89-11d3-9a0c-0305e82c3301/raw/a.jpg") // "3f2504e0-4f89-11d3-9a0c-0305e82c3301"`
- **`formatCountWithNoun(count, forms, options)`** — A count with its noun in the plural form the locale's rules pick — "1 task", "3 tasks" — with the number localized too ("1,200 tasks"). `formatCountWithNoun(1200, { one: "task", other: "tasks" }, { locale: "en-US" }) // "1,200 tasks"`
- **`getInitialsFromName(name, options)`** — Up to two initials from a name — the first letter of its first and last words, uppercased. `getInitialsFromName("Ada King Lovelace") // "AL"`
- **`humanizeConstant(value, options)`** — Turns a CONSTANT_NAME into a sentence-cased label: "ARTS_AND_CULTURE" → "Arts and culture". `humanizeConstant("ARTS_AND_CULTURE") // "Arts and culture"`
- **`isStringPalindrome(value)`** — Whether a string reads the same both ways, ignoring case, accents and anything that is not a letter or digit in any script — so "A man, a plan, a canal: Panama" qualifies. `isStringPalindrome("racecar") // true`
- **`joinFullName(firstName, lastName)`** — Joins a first and last name into one display name, trimming each part and collapsing inner whitespace — the inverse of `splitFullName`. `joinFullName(" Ada ", "Lovelace") // "Ada Lovelace"`
- **`maskString(value, visibleCharacters = 4, options)`** — Hides all but the trailing characters of a sensitive value, one `maskCharacter` (default "•") per hidden character. `maskString("4242424242424242") // "••••••••••••4242"`
- **`normalizeEmailAddress(email)`** — The form to store and compare an email address in: trimmed, NFKC-normalized and lowercased, so `Ada@Example.com` and `ada@example.com` are one account. `normalizeEmailAddress("  Ada.Lovelace@Example.COM ") // "ada.lovelace@example.com"`
- **`normalizeStringWhitespace(value)`** — Collapses every run of whitespace into a single space and trims the ends; `null` and `undefined` read as `""`. `normalizeStringWhitespace("hello    world ") // "hello world"`
- **`reverseString(value)`** — Reverses a string by user-perceived character, so emoji, flags and accented letters survive. `reverseString("hello") // "olleh"`
- **`serializeJsonLd(data)`** — JSON for an inline `<script type="application/ld+json">`: `JSON.stringify` with `<`, `>`, `&` and the U+2028/U+2029 separators written as `\u` escapes, so a `</script>` inside a title or description cannot close the tag. `serializeJsonLd({ name: "</script>" }) // '{"name":"\\u003c/script\\u003e"}'`
- **`splitFullName(fullName)`** — Splits a full name into a first name and everything after it. `splitFullName("Ada Lovelace") // { firstName: "Ada", lastName: "Lovelace" }`
- **`stripHtmlTagsFromString(value)`** — Not a sanitizer — never use the output as safe HTML; it removes anything that looks like a tag, for a plain-text excerpt. `stripHtmlTagsFromString("<p>Hello</p>") // "Hello"`
- **`stripToAlphanumeric(value)`** — Reduces a string to lowercase ASCII letters and digits, for use as a comparison key. `stripToAlphanumeric("O'Brien-Smith") // "obriensmith"`
- **`truncateString(value, maxLength, options)`** — Shortens a string to at most `maxLength` characters, ellipsis included, never splitting an emoji or accented letter. `truncateString("This is a long string", 10) // "This is a…"`

Types: `CapitalizeStringOptions`, `ConvertStringToTitleCaseOptions`, `CountWordsInStringOptions`, `CreateSlugFromStringOptions`, `PluralForms`, `FormatCountWithNounOptions`, `GetInitialsFromNameOptions`, `HumanizeConstantOptions`, `MaskStringOptions`, `TruncateStringOptions`

</details>

#### `time`

```ts
formatMillisToShortDuration(runtime); // "2h 30m"
formatTimeComponentsTo12Hour({ hours: 14, minutes: 30 }); // "2:30 PM"
```

<details>
<summary>All 16 exports</summary>

- **`addMinutesToTime(timeString, minutesToAdd)`** — Adds minutes to an HH:MM (or HH:MM:SS) time and returns HH:MM, wrapping around midnight; a negative amount subtracts. `addMinutesToTime("14:30", 45) // "15:15"`
- **`convertTimeTo24Hour(time)`** — Converts 12-hour components to 24-hour ones: 12 AM is hour 0, 12 PM hour 12, and the period is read in any case. `convertTimeTo24Hour({ hours: 2, minutes: 30, period: "PM" }) // { hours: 14, minutes: 30 }`
- **`floorDateTimeLocalToHalfHour(value)`** — Floors a `YYYY-MM-DDTHH:mm` string — the value `<input type="datetime-local">` produces — to the preceding half-hour (`:00` or `:30`). `floorDateTimeLocalToHalfHour("2026-09-23T10:42") // "2026-09-23T10:30"`
- **`floorDateTimeLocalToHour(value)`** — Floors a `YYYY-MM-DDTHH:mm` string — the value `<input type="datetime-local">` produces — to the top of its hour, for schedulers that only fire on the hour. `floorDateTimeLocalToHour("2026-09-23T10:42") // "2026-09-23T10:00"`
- **`formatDateToTime(date, options)`** — The HH:MM:SS time of a Date on a 24-hour clock, in the runtime's local time zone or in `timeZone` when given. `formatDateToTime(new Date("2024-01-15T15:30:45Z"), { timeZone: "UTC" }) // "15:30:45"`
- **`formatMillisToClockDuration(ms)`** — Formats a duration in milliseconds as HH:MM:SS, flooring partial seconds and letting hours pass 99 rather than wrap. `formatMillisToClockDuration(3661000) // "01:01:01"`
- **`formatMillisToDuration(ms, options)`** — A duration in milliseconds as words through `Intl.DurationFormat`, naming each non-zero unit from days to seconds — "1 day, 1 hour, 1 minute, 1 second" with the defaults, `locale: "en"` and `style: "long"` (`"short"` and `"narrow"` abbreviate); an invalid locale falls back to the runtime's. `formatMillisToDuration(90061000) // "1 day, 1 hour, 1 minute, 1 second"`
- **`formatMillisToShortDuration(ms, options)`** — A duration in milliseconds as hours and minutes through `Intl.DurationFormat` — "2h 30m" with the defaults, `locale: "en"` and `style: "narrow"`; `style: "long"` gives "2 hours, 30 minutes" for an `aria-label`. `formatMillisToShortDuration(9000000) // "2h 30m"`
- **`formatSecondsToClockDuration(totalSeconds, includeHours = true)`** — Formats a duration in seconds as HH:MM:SS, or MM:SS when `includeHours` is `false` and there are no hours. `formatSecondsToClockDuration(3661) // "01:01:01"`
- **`formatTimeComponentsTo12Hour(time)`** — Converts 24-hour components to a localized 12-hour string: midnight is "12:00 AM", noon "12:00 PM" with the default `locale`, `"en-US"`; an invalid locale falls back to the runtime's. `formatTimeComponentsTo12Hour({ hours: 14, minutes: 30 }) // "2:30 PM"`
- **`formatTimeTo12Hour(time, options)`** — Formats an HH:MM or HH:MM:SS time on a 24-hour clock as a localized 12-hour string, dropping any seconds — "2:30 PM" with the default `locale`, `"en-US"`; an invalid locale falls back to the runtime's. `formatTimeTo12Hour("14:30") // "2:30 PM"`
- **`getTimeComponents(date)`** — The local hours, minutes and seconds of a Date, as numbers. `getTimeComponents(new Date(2024, 0, 15, 15, 30, 45)) // { hours: 15, minutes: 30, seconds: 45 }`
- **`getTimeDifferenceInMillis(startTime, endTime)`** — The signed difference in milliseconds from one HH:MM or HH:MM:SS time to another on the same day — negative when `endTime` is earlier. `getTimeDifferenceInMillis("14:00", "16:30") // 9000000`
- **`isTimeInRange(time, range)`** — Checks whether an HH:MM (or HH:MM:SS) time is within an inclusive range. `isTimeInRange("14:00", { start: "09:00", end: "17:00" }) // true`
- **`isValidTimeString(timeString)`** — Checks whether a string is a valid HH:MM or HH:MM:SS time on a 24-hour clock (a one-digit hour is allowed). `isValidTimeString("25:00") // false`
- **`parseTimeString(timeString)`** — Parses an HH:MM or HH:MM:SS time on a 24-hour clock (a one-digit hour is allowed) into numbers, with seconds `0` when absent. `parseTimeString("14:30") // { hours: 14, minutes: 30, seconds: 0 }`

Types: `ConvertTimeTo24HourOptions`, `FormatDateToTimeOptions`, `FormatMillisToDurationOptions`, `FormatMillisToShortDurationOptions`, `FormatTimeComponentsTo12HourOptions`, `FormatTimeTo12HourOptions`, `IsTimeInRangeOptions`

</details>

#### `url`

```ts
router.push(getSafeRedirectPath(searchParams.get("redirect"), "/")); // open-redirect safe
getOgImageUrl({ siteUrl, title: post.title }); // cover image or generated OG endpoint
fetch(
  joinUrlPath(apiBase, "/users") +
    buildQueryString({ page, tag: tags }, { prefix: true }),
);
```

<details>
<summary>All 7 exports</summary>

- **`buildQueryString(params, options)`** — A URL query string from a plain object: `undefined`, `null`, `NaN`, infinities and invalid dates skipped, arrays as repeated keys, dates as ISO strings. `buildQueryString({ q: "tea cups", page: 2, tag: ["a", "b"], sort: undefined }) // "q=tea+cups&page=2&tag=a&tag=b"`
- **`buildShareUrl(options)`** — The link that opens a platform's share screen for a URL, every value `encodeURIComponent`-encoded. `buildShareUrl({ platform: "x", url: "https://example.com/post", text: "Read this" }) // "https://x.com/intent/tweet?text=Read%20this&url=https%3A%2F%2Fexample.com%2Fpost"`
- **`getOgImageUrl(options)`** — The Open Graph image URL for a page: `coverImage` when set, otherwise `siteUrl` joined to the image endpoint (`path`, default `/api/og`) with `title` and `subtitle` as query params. `getOgImageUrl({ siteUrl: "https://example.com", title: "Privacy" }) // "https://example.com/api/og?title=Privacy"`
- **`getSafeRedirectPath(redirect, fallback)`** — Validates a `?redirect=...` value before sending the user to it, returning it unchanged when it is a same-origin path and `fallback` otherwise. `getSafeRedirectPath("/account", "/") // "/account"`
- **`isExternalUrl(href, origin)`** — Whether a link leaves the given origin. `isExternalUrl("https://github.com/timonwa", "https://timonwa.com") // true`
- **`isHttpUrl(value)`** — Whether a string is an absolute `http:` or `https:` URL, judged by the WHATWG URL parser — not `startsWith("http")`, which also passes "httpfoo". `isHttpUrl("https://example.com/a?b=1") // true`
- **`joinUrlPath(base, ...segments)`** — Joins a base URL and path segments with exactly one `/` between each, whatever slashes they arrive with. `joinUrlPath("https://api.example.com/v1/", "/users/", "42") // "https://api.example.com/v1/users/42"`

Types: `QueryValue`, `QueryParams`, `BuildQueryStringOptions`, `SharePlatform`, `BuildShareUrlOptions`, `GetOgImageUrlOptions`

</details>

#### `validation`

```ts
const result = validateEmail("ada@"); // { valid: false, message: "Enter an email address in the correct format, like name@example.com" }
const results = validateFiles(files, (file) =>
  validateImageFile(file, { allowedTypes: MY_TYPES }),
);
if (hasValidationErrors(results)) show(results);
```

<details>
<summary>All 27 exports</summary>

- **`hasValidationErrors(results)`** — Checks whether any result in a list of validation results is invalid; a `null` list, and `null` entries in it, count as no errors. `hasValidationErrors([{ valid: true }, { valid: false, message: "Name is required" }]) // true`
- **`DEFAULT_DOCUMENT_TYPES`** — Word and PDF; pass your product's own list to change the policy.
- **`validateDocumentFile(file, options)`** — Validates a file's MIME type against `allowedTypes`, defaulting to Word and PDF (`DEFAULT_DOCUMENT_TYPES`), as `validateFileType` does — "Select a file" when it is missing, types named by `typeLabels` and wrapped in FSI/PDI (U+2068/U+2069). `validateDocumentFile(new File([], "cv.pdf", { type: "application/pdf" })) // { valid: true }`
- **`DEFAULT_EMAIL_MESSAGES`** — The English messages `validateEmail` returns; pass `messages` to replace any of them.
- **`validateEmail(email, options)`** — Format-level email check — `something@something.tld`, at most 254 characters. `validateEmail("ada@") // { valid: false, message: "Enter an email address in the correct format, like name@example.com" }`
- **`DEFAULT_FILE_SIZE_MESSAGES`** — The English messages the file-size validators return; `maxSizeBytes` may be `NaN` when unset.
- **`validateFileSize(file, options)`** — Validates that a file is no larger than `maxSizeBytes` bytes. `validateFileSize(new File(["hello"], "a.txt"), { maxSizeBytes: 1024 }) // { valid: true }`
- **`DEFAULT_FILE_TYPE_LABELS`** — The names people know file types by, keyed by MIME type; `typeLabels` adds or overrides entries.
- **`DEFAULT_FILE_TYPE_MESSAGES`** — The English messages the file-type validators return; labels arrive deduplicated.
- **`validateFileType(file, options)`** — Validates a file's MIME type against `allowedTypes`; a missing file gives "Select a file" and a `null` list allows nothing. `validateFileType(null, { allowedTypes: ["image/png"] }) // { valid: false, message: "Select a file" }`
- **`validateFiles(files, validator)`** — Runs one validator over a list of files, returning a result per file in the same order; a `null` list reads as `[]`. `validateFiles([new File([], "a.png", { type: "image/png" })], validateImageFile) // [{ valid: true }]`
- **`DEFAULT_IMAGE_TYPES`** — The web-safe default; pass your product's own policy to narrow or widen it.
- **`validateImageFile(file, options)`** — Validates a file's MIME type against `allowedTypes`, defaulting to the web-safe image set (`DEFAULT_IMAGE_TYPES`: JPEG, PNG, WebP, GIF), as `validateFileType` does — "Select a file" when it is missing, types named by `typeLabels` and wrapped in FSI/PDI (U+2068/U+2069). `validateImageFile(new File([], "a.png", { type: "image/png" })) // { valid: true }`
- **`DEFAULT_NUMBER_RANGE_MESSAGES`** — The English messages `validateNumberRange` returns; `fieldName` arrives as `""` when none was given.
- **`validateNumberRange(value, options)`** — Validates that a number is within `min` and `max`, inclusive; `NaN` and infinities (a failed `Number("abc")`) are invalid. `validateNumberRange(12, { min: 1, max: 10 }) // { valid: false, message: "Enter a number between 1 and 10" }`
- **`DEFAULT_PASSWORD_MESSAGES`** — The English messages `validatePassword` returns; pass `messages` to replace any of them.
- **`validatePassword(password, options)`** — Password rules, each toggleable, returning every failed rule in `messages` so a form can show the full checklist; `message` is the first. `validatePassword("Password123") // { valid: true, message: undefined, messages: [] }`
- **`validatePdfFile(file, options)`** — Validates that a file's MIME type is `application/pdf`, as `validateFileType` does — "Select a file" when it is missing, types named by `typeLabels` and wrapped in FSI/PDI (U+2068/U+2069). `validatePdfFile(new File([], "cv.pdf", { type: "application/pdf" })) // { valid: true }`
- **`DEFAULT_REQUIRED_MESSAGES`** — The English messages `validateRequired` returns; `fieldName` arrives as `""` when none was given.
- **`validateRequired(value, options)`** — Non-empty check across the shapes a form produces: `undefined`, `null`, a whitespace-only string and an empty array all fail. `validateRequired("  ") // { valid: false, message: "Complete this field" }`
- **`DEFAULT_STRING_LENGTH_MESSAGES`** — The English messages `validateStringLength` returns; `fieldName` arrives as `""` when none was given.
- **`validateStringLength(value, options)`** — Validates that a string's length is within `minLength` and `maxLength`, inclusive, counting user-perceived characters (`"👍👍👍"` is 3); `null` reads as `""`. `validateStringLength("Ada", { minLength: 5 }) // { valid: false, message: "Enter at least 5 characters" }`
- **`DEFAULT_URL_MESSAGES`** — The English messages `validateUrl` returns; `protocols` arrive normalized (`"https:"`).
- **`validateUrl(url, options)`** — Validates that a string is an absolute URL whose protocol is allowed — `http:` and `https:` unless `protocols` lists others — so a `javascript:`, `data:` or `file:` URL can't reach an `href`. `validateUrl("javascript:alert(1)") // { valid: false, message: "Enter a web address that starts with http:// or https://" }`
- **`DEFAULT_VIDEO_TYPES`** — The web-common defaults (MP4, WebM, Ogg, QuickTime); pass your own list to change the policy.
- **`DEFAULT_VIDEO_FILE_MESSAGES`** — The English messages `validateVideoFile` returns; pass `messages` to replace any of them.
- **`validateVideoFile(file, options)`** — Validates a video's MIME type against `allowedTypes` (`DEFAULT_VIDEO_TYPES`) as `validateFileType` does ("Select a file" when missing; types named by `typeLabels`, wrapped in FSI/PDI) and, given `maxSizeBytes`, its size as `validateFileSize` does (`NaN` fails every file). `validateVideoFile(new File([], "a.mp4", { type: "video/mp4" }), { maxSizeBytes: 50_000_000 }) // { valid: true }`

Types: `ValidateDocumentFileOptions`, `ValidateEmailMessages`, `ValidateEmailOptions`, `ValidateFileSizeMessages`, `ValidateFileSizeOptions`, `ValidateFileTypeMessages`, `ValidateFileTypeOptions`, `ValidateImageFileOptions`, `ValidateNumberRangeMessages`, `ValidateNumberRangeOptions`, `ValidatePasswordMessages`, `ValidatePasswordOptions`, `ValidatePdfFileOptions`, `ValidateRequiredMessages`, `ValidateRequiredOptions`, `ValidateStringLengthMessages`, `ValidateStringLengthOptions`, `ValidateUrlMessages`, `ValidateUrlOptions`, `ValidateVideoFileMessages`, `ValidateVideoFileOptions`, `ValidationMessage`, `ValidationResult`

</details>

### Browser — `@timonwa/app-utilities/browser`

#### `browser/clipboard`

```ts
const copied = await copyTextToClipboard(inviteCode);
setLabel(copied ? "Copied" : "Press ⌘C");
```

<details>
<summary>All 2 exports</summary>

- **`copyTextToClipboard(text)`** — Copies text to the clipboard, resolving `true` on success and `false` if unsupported, denied, or not in a browser. `const copied = await copyTextToClipboard("K3F7-9TXM"); // true`
- **`readTextFromClipboard()`** — Reads text from the clipboard, resolving `null` when the API is missing, permission is denied or it runs outside a browser. `const pasted = await readTextFromClipboard(); // "K3F7-9TXM", or null when denied`

</details>

#### `browser/file`

```ts
downloadBlobAsFile(new Blob([csv], { type: "text/csv;charset=utf-8" }), "orders.csv");
```

<details>
<summary>1 export</summary>

- **`downloadBlobAsFile(blob, fileName)`** — Saves a Blob as a file through the browser's download flow, for CSV exports and generated images. `downloadBlobAsFile(new Blob(["id,total\n1,9.99"], { type: "text/csv" }), "orders.csv") // true; saves orders.csv`

</details>

#### `browser/image`

```ts
const upload = await compressImage(file, { maxWidth: 1920, quality: 0.8 });
// never wider than 1920 px; without `type`, an unresized image that re-encodes larger comes back as the original
```

<details>
<summary>1 export</summary>

- **`compressImage(file, options)`** — Resizes and re-encodes an image File in the browser, keeping its aspect ratio and EXIF orientation. `await compressImage(photo, { maxWidth: 1920 }) // a 4000x3000 photo.jpg comes back as a 1920x1440 photo.jpg`

Types: `CompressImageOptions`

</details>

#### `browser/storage`

```ts
// Any script on the page can read web storage: never store tokens or personal data in it.
setLocalStorageItemWithExpiry("dismissed-banner", true, { expiryMillis: 86_400_000 }); // hide it for a day
const isBannerDismissed = getLocalStorageItemWithExpiry("dismissed-banner", {
  defaultValue: false,
}); // false once expired or on the server
```

<details>
<summary>All 20 exports</summary>

- **`clearLocalStorage()`** — Removes every item from localStorage. `clearLocalStorage() // getLocalStorageKeys() is now []`
- **`clearSessionStorage()`** — Removes every item from sessionStorage. `clearSessionStorage() // getSessionStorageKeys() is now []`
- **`getLocalStorageItemWithExpiry(key, options)`** — Gets an unexpired item from localStorage, or `defaultValue` when it is missing, expired or fails `validate`, outside a browser and for a `null` key. `getLocalStorageItemWithExpiry("dismissed-banner", { defaultValue: false }) // true until it expires, then false`
- **`getLocalStorageItem(key, options)`** — Gets a JSON item from localStorage, or `defaultValue` when it is missing, unparseable or fails `validate`, outside a browser and for a `null` key. `getLocalStorageItem("theme", { defaultValue: "light" }) // "dark" when stored, "light" when unset`
- **`getLocalStorageKeys()`** — Gets every key in localStorage, including ones named like a Storage member (`length`), or `[]` outside a browser and where the browser blocks storage. `getLocalStorageKeys() // ["theme", "dismissed-banner"]`
- **`getLocalStorageSize()`** — Estimates the bytes localStorage holds, counting two per UTF-16 character of every key and value (empty values included); `0` outside a browser and where the browser blocks storage. `getLocalStorageSize() // 22 when it holds only setLocalStorageItem("theme", "dark")`
- **`getSessionStorageItemWithExpiry(key, options)`** — Gets an unexpired item from sessionStorage, or `defaultValue` when it is missing, expired or fails `validate`, outside a browser and for a `null` key. `getSessionStorageItemWithExpiry("draft-title", { defaultValue: "" }) // "Weekly update" until it expires, then ""`
- **`getSessionStorageItem(key, options)`** — Gets a JSON item from sessionStorage, or `defaultValue` when it is missing, unparseable or fails `validate`, outside a browser and for a `null` key. `getSessionStorageItem("checkout-step", { defaultValue: 1 }) // 2 when stored, 1 when unset`
- **`getSessionStorageKeys()`** — Gets every key in sessionStorage, including ones named like a Storage member (`length`), or `[]` outside a browser and where the browser blocks storage. `getSessionStorageKeys() // ["checkout-step"]`
- **`getSessionStorageSize()`** — Estimates the bytes sessionStorage holds, counting two per UTF-16 character of every key and value (empty values included); `0` outside a browser and where the browser blocks storage. `getSessionStorageSize() // 28 when it holds only setSessionStorageItem("checkout-step", 2)`
- **`hasLocalStorageItem(key)`** — Checks whether a key exists in localStorage; `false` for a `null` key, outside a browser and where the browser blocks storage. `hasLocalStorageItem("dismissed-banner") // true once it has been set`
- **`hasSessionStorageItem(key)`** — Checks whether a key exists in sessionStorage; `false` for a `null` key, outside a browser and where the browser blocks storage. `hasSessionStorageItem("checkout-step") // true once it has been set`
- **`isLocalStorageAvailable()`** — Checks whether localStorage is available in the current environment; `false` outside a browser and where the browser blocks it. `isLocalStorageAvailable() // false during server rendering`
- **`isSessionStorageAvailable()`** — Checks whether sessionStorage is available in the current environment; `false` outside a browser and where the browser blocks it. `isSessionStorageAvailable() // false during server rendering`
- **`removeLocalStorageItem(key)`** — Removes an item from localStorage. `removeLocalStorageItem("dismissed-banner") // hasLocalStorageItem("dismissed-banner") is now false`
- **`removeSessionStorageItem(key)`** — Removes an item from sessionStorage. `removeSessionStorageItem("checkout-step") // hasSessionStorageItem("checkout-step") is now false`
- **`setLocalStorageItemWithExpiry(key, value, options)`** — Sets an item in localStorage that expires `expiryMillis` from now, returning `true` when written. `setLocalStorageItemWithExpiry("dismissed-banner", true, { expiryMillis: 86_400_000 }) // true; hidden for a day`
- **`setLocalStorageItem(key, value)`** — Sets an item in localStorage as JSON, returning `true` when written. `setLocalStorageItem("theme", "dark") // true`
- **`setSessionStorageItemWithExpiry(key, value, options)`** — Sets an item in sessionStorage that expires `expiryMillis` from now, returning `true` when written. `setSessionStorageItemWithExpiry("draft-title", "Weekly update", { expiryMillis: 1_800_000 }) // true; kept for 30 minutes`
- **`setSessionStorageItem(key, value)`** — Sets an item in sessionStorage as JSON, returning `true` when written. `setSessionStorageItem("checkout-step", 2) // true`

Types: `GetLocalStorageItemWithExpiryOptions`, `GetLocalStorageItemOptions`, `GetSessionStorageItemWithExpiryOptions`, `GetSessionStorageItemOptions`, `SetLocalStorageItemWithExpiryOptions`, `SetSessionStorageItemWithExpiryOptions`

</details>

<!-- api:end -->

## Conventions

The rules every function follows:

- **Verb-first, descriptive names.** `convertBytesToMegabytes`, not `toMB`. `parse*` returns `T | null` and never guesses; `format*` degrades and never throws; `convert*` is exact.
- **Inputs are never mutated**, and `null`/`undefined` are tolerated everywhere.
- **Locale and time zone are explicit.** Formatters take a `locale` (defaulting to the runtime's), and anything that depends on the calendar takes a `timeZone`, so a server and a browser can agree.
- **Standards over guesses** — Intl for locale-aware formatting, ISO 4217 for currency minor units, ISO 8601 for dates and RFC 4180 for CSV.
- **Nothing project-specific is baked in.** Watermark ids, allowed file types, maintenance codes, OG endpoints and validation messages are all parameters with sensible defaults.

## Support and security

Ask questions and report bugs in [GitHub Issues](https://github.com/Timonwa/app-utilities/issues). Report a vulnerability privately, as described in the [security policy](https://github.com/Timonwa/app-utilities/security/policy).

## Contributing

Bug reports and PRs welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
