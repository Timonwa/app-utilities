---
"@timonwa/app-utilities": minor
---

You can now build slugs, query strings, CSV files, share links and HMAC signatures, read `datetime-local` values in a chosen time zone, retry failed calls with backoff, and read a client's IP safely, without writing those helpers yourself. No existing function changes behaviour, so no action is needed to upgrade.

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
