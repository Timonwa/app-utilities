---
"@timonwa/app-utilities": minor
---

This release fixes security issues and wrong results found in a full review of every helper. Upgrade if you use the email, HTML or case-conversion helpers on user input, compare secrets with `isTimingSafeEqual`, convert currencies, read date-only ISO strings west of UTC, or render the `/browser` storage helpers on a server. Inputs that already worked give the same result, except where a line below says otherwise.

Security:

- `validateEmail`, `stripHtmlTagsFromString`, the five `convertStringTo*Case` functions and `buildCloudinaryPublicId` no longer stall on long crafted input; a 200,000-character string took from seconds to minutes and now takes milliseconds. `validateEmail` now rejects addresses longer than 254 characters.
- `isTimingSafeEqual` now returns `false` when either value is empty, `null` or `undefined`. Before, two missing values compared equal, so an unset expected secret let any request through.
- `validateUrl` now accepts only `http:` and `https:` URLs by default, so `javascript:`, `data:`, `vbscript:` and `file:` values are invalid. Pass `{ protocols: [...] }` to allow others.
- `maskString` now masks a value no longer than `visibleCharacters` in full (`maskString("1234")` is `"••••"`, not `"1234"`) and masks everything when the count isn't a positive whole number, so a short CVV or PIN is never shown.
- On Node 25 and later, the `/browser` storage helpers no longer read or write Node's process-wide `sessionStorage` or `localStorage` during server rendering, where one user's data could reach the next request. Outside a browser they return their empty result or do nothing, and they no longer log when the browser blocks storage.
- `isCloudinaryUrl` now checks the real hostname, so look-alike hosts such as `res.cloudinary.com.evil.example` are rejected and the Cloudinary helpers leave them untouched.

Fixed:

- `convertCurrencyToSmallestUnit(1000, "HUF")` now returns `100000`. HUF, IDR, PKR, COP, IQD and 11 other currencies use their ISO 4217 minor units instead of Intl's display digits, which also changes `convertCurrencyToMainUnit`, `formatCurrencyFromMinorUnit`, `formatCurrencyMapFromMinorUnits` and `getCurrencyFractionDigits` for those codes.
- `roundNumberToDecimal`, `getRoundedCurrencyAmount` and `convertCurrencyToSmallestUnit` round half away from zero on the decimal a number prints as: `1.005` rounds to `1.01` instead of `1`, and `-0.125` to `-0.13` instead of `-0.12`.
- `parseCurrencyString` no longer guesses: `"1,5"`, `"12,34"`, `"1.234.567"` and `"5 apples 3"` return `null`, and `"(1,234.50)"` returns `-1234.5`. When both `.` and `,` appear, the last one is the decimal point, so `"1.234,56"` is still `1234.56`. `isValidCurrencyString` follows the same rules.
- `parseStringToNumber` returns `null` for hex, binary and octal literals such as `"0x10"` instead of reading them as 16, 3 and 15.
- The number, currency and bytes `format*` functions return `""` for `null`, `undefined`, `NaN` and ±Infinity (a missing price no longer shows as `"$0.00"`, and `formatBytes(NaN)` is no longer `"0.00 B"`), clamp out-of-range decimals instead of throwing, and fall back to the runtime locale when given an invalid one.
- A date-only ISO string such as `"2024-01-15"` is now that calendar day in every time zone; west of UTC, `formatISOToShortDate`, `isISODateToday` and the other ISO readers read it as the day before. `convertISOStringToMillis` now returns the same instant as `convertISOStringToDate` (local midnight), and `null` instead of `0` for `null`.
- The ISO helpers accept only ISO 8601 strings: `"Thu Jan 15 2024"`, RFC 1123 dates, `"1"`, impossible dates like `2024-02-31` and malformed offsets like `+1111` now read as invalid (`""`, `false`, `null` or an Invalid Date) instead of being guessed. Every ISO 8601 form `parseISO` reads, including `20240115`, week and ordinal dates, still works.
- Date formatters return `""` for invalid dates, `null`, out-of-range millis or an invalid locale instead of throwing or printing `"NaN-NaN-NaN"`, `"Invalid Date"` or `"in NaNy"`, and `dateStyle`/`timeStyle` now work in the readable-date formatters. `add*ToISODate` and `subtract*FromISODate` return `""` for a string that isn't ISO instead of throwing.
- `isValidISODateString` no longer throws on `null` and rejects non-ISO strings and impossible dates; `isDateToday(null)` returns `false` instead of throwing; `createDateFromComponents` keeps years 0–99; `formatDateToIsoDate` and `formatMillisToIsoDate` pad years below 1000.
- `parseFirestoreTimestampToDate` returns `null` instead of an Invalid Date for non-finite or out-of-range values and returns a copy of a Date input, so the Firestore formatters show their fallback instead of throwing or printing `NaN`. `getFirestoreTimestampSortMillis` and `compareFirestoreTimestamps` no longer throw on a non-function `toMillis` and sort every invalid value as the oldest.
- `isTimeInRange` handles ranges that cross midnight (`"23:00"` is in 22:00–06:00). `isTimeInRange`, `addMinutesToTime` and `getTimeDifferenceInMillis` no longer read an invalid time as midnight: they return `false`, `""` and `NaN`. `addMinutesToTime` floors fractional minutes, and `parseTimeString(null)` no longer throws.
- `extractPublicIdFromCloudinaryUrl` no longer drops folders containing an underscore (`user_uploads/a` came back as `a`), skips every step of a chained transformation and a signature, and keeps the extension of raw assets. Adding a transformation to such a URL no longer produces a broken `user_uploads,w_40/` path.
- When a Cloudinary URL already carries a transformation, `applyCloudinaryTransform`, `buildCloudinaryBlurUrl`, `buildCloudinaryResizedUrl` and `buildCloudinarySrcset` add their step after it instead of merging into it, which removes invalid mixed-crop URLs. Those URLs change and are new derivatives; URLs without a transformation are unchanged. `buildCloudinaryPublicId` no longer writes `"null"` or `"undefined"` into ids.
- `findFirstErrorMessage` no longer overflows the stack on react-hook-form error objects and never returns text from a field's `ref` element; the value you pass in is read exactly as before.
- `getErrorMessage` reads `{ message }` objects in `response.data.errors` instead of returning `[object Object]`, returns the generic message instead of `undefined` or an empty string, and no longer throws.
- `getErrorRetryAfterSeconds` reads fetch and ky `Headers` and any casing of `Retry-After`, understands HTTP-date values, treats `Retry-After: 0` as 0, rejects forms like `0x10`, and never returns `NaN`, `Infinity` or a negative number.
- `validateNumberRange` reports `NaN`, infinities and missing values as invalid instead of valid.
- `extractIdFromSlug` and `extractNameFromSlug` recover a UUID id whole (it came back as its last group), no longer throw `URIError` on a malformed `%`, and read `null` as `""`.
- `decodeBase64Url` returns `null`, as documented, for invalid UTF-8 and characters outside the base64url alphabet, and reads `null` as empty.
- `extractSocialUsername` reads Bluesky profiles, mobile and country subdomains, uppercase URLs and YouTube or LinkedIn path prefixes, and returns `""` instead of the domain or a path word for unknown sites and pages that name no profile, and for `null` (it threw).
- `stripHtmlTagsFromString` now drops the contents of `<script>` and `<style>` elements and keeps a stray `<` that opens no tag.
- Country names are corrected to current English names (`"Turkey"` is now `"Türkiye"`, `"Iran, Islamic Republic of Persian Gulf"` is now `"Iran"`, and 13 more); `getCountryByName` and `searchCountriesByName` still find the old names.
- `compressImage` resolves with the original file instead of rejecting where `createImageBitmap` or `OffscreenCanvas` is missing, such as on a server. It returns the resized image whenever it resized, even if the re-encoded file is larger, so `maxWidth: 1920` never gives back the full-size original with its EXIF/GPS data.
- `copyTextToClipboard(null)` and `copyTextToClipboard(undefined)` copy an empty string instead of the words `"null"` and `"undefined"`.

Added:

- `validateUrl` takes `{ protocols }`, `parseCurrencyString` takes `{ decimalSeparator }`, `convertFirestoreTimestampToDateTimeLocal` takes `{ timeZone }`, and month and year arithmetic on ISO strings and millis (`addMonthsToISODate`, `subtractMonthsFromISODate` and their year and millis siblings) takes `{ timeZone }`, so a server and a browser get the same result.
- `safeRedirectPath`, `isTimingSafeEqual` and the number formatters accept `null` and `undefined` in their types, so values such as `searchParams.get("redirect")` pass without a cast.
