// Regenerates the API reference between the api markers in README.md from the source
// JSDoc. Run via `pnpm docs:api`; `pnpm verify` fails if the README is out of date, so
// the reference cannot drift from the code — the only way a comprehensive README stays
// truthful.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = fileURLToPath(new URL("../src", import.meta.url));
const README = fileURLToPath(new URL("../README.md", import.meta.url));

/** One hand-written "how you actually use it" snippet per module, shown above its
 *  generated reference. Kept here so the whole section regenerates as one unit. */
const MODULE_USAGE = {
  array: `const upcoming = getArraySortedByKey(events, "startDate");
const visible = getArrayItemsBySearchTerm(upcoming, query, { fields: ["name", "venue"] });
const pages = getArrayChunks(visible, 20); // page-sized slices`,
  async: `const data = await retryWithBackoff(() => fetchReport(id), { attempts: 4, shouldRetry: isFetchNetworkError });
await waitForMillis(500, { signal: controller.signal }); // rejects if aborted`,
  bytes: `formatBytes(file.size); // "4.20 MB"
const limit = parseSizeToBytes("50 MB"); // 52428800
getUsageLevel(getStoragePercent(used, quota)); // "high" -> map to your own colours`,
  cloudinary: `const url = buildCloudinaryUrl({ cloudName, publicId, version });
<img src={buildCloudinaryResizedUrl(url, 1024)} srcSet={buildCloudinarySrcset(url)} sizes="(max-width: 768px) 100vw, 768px" />`,
  country: `getCountryByCode("NG")?.flag; // "🇳🇬"
searchCountriesByName(query); // filter a country picker as the user types; accents ignored`,
  crypto: `if (!isTimingSafeEqual(providedToken, expectedToken)) return notFound(); // no timing leak
const checksum = await hashTextToSha256Hex(payload); // node, browser, and edge`,
  csv: `const csv = buildCsvFromRows([["name", "email"], ...users.map((u) => [u.name, u.email])]); // formula cells neutralized
const rows = parseCsvToRows(upload); // string[][] | null when malformed`,
  currency: `formatCurrencyFromMinorUnit(123450, "NGN", { locale: "en-NG" }); // "₦1,234.50"
const amount = parseCurrencyString(input); // number | null — "free" is not 0`,
  date: `formatDateToRelative(post.createdAt, { locale: "en" }); // "2 hours ago"
const due = addMonthsToDate(new Date(), 1); // clamps: Jan 31 + 1mo = Feb 28/29
getTodayIsoDate({ timeZone: "Africa/Lagos" }); // that zone's calendar date, never UTC-shifted
const startsAt = parseDateTimeLocal(form.startsAt, { timeZone: "Africa/Lagos" }); // Date | null`,
  error: `catch (error) {
  toast.error(formatError(error, { messageForCode: (c) => AUTH_MESSAGES[c] }));
  if (hasErrorStatusCode(error, 429)) await waitForMillis((getErrorRetryAfterSeconds(error) ?? 1) * 1000);
}`,
  firestore: `const date = parseFirestoreTimestampToDate(doc.createdAt); // any wire/SDK shape, or null
events.sort((a, b) => getFirestoreTimestampSortMillis(a.startsAt) - getFirestoreTimestampSortMillis(b.startsAt));
<input type="datetime-local" value={formatFirestoreTimestampToDateTimeLocal(event.startsAt, { timeZone: "Africa/Lagos" })} />`,
  form: `const message = findFirstErrorMessage(form.formState.errors); // works at any depth
const email = getFormDataString(formData, "email"); // undefined when blank or a file`,
  number: `formatCompactNumber(followers, { locale: "en-US" }); // "1.5M"
const price = parseStringToNumber(input); // null for "", never 0`,
  random: `const code = generateReadableCode(); // "K3F7-9TXM", crypto-random, no ambiguous chars
const otp = generateNumericCode(6); // crypto-random too — users redeem these`,
  request: `const ip = getClientIpFromHeaders(request.headers, { trustedProxyCount: 1 }); // read from the right, not spoofable`,
  string: `convertStringToKebabCase("v2 Rollout"); // "v2-rollout" — digits stay attached
truncateString(title, 60); // never exceeds 60, ellipsis included
maskString(cardNumber); // "••••••••••••4242"`,
  time: `formatMillisToShortDuration(runtime); // "2h 30m"
formatTimeComponentsTo12Hour({ hours: 14, minutes: 30 }); // "2:30 PM"`,
  url: `router.push(getSafeRedirectPath(searchParams.get("redirect"), "/")); // open-redirect safe
getOgImageUrl({ siteUrl, title: post.title }); // cover image or generated OG endpoint
fetch(joinUrlPath(apiBase, "/users") + buildQueryString({ page, tag: tags }, { prefix: true }));`,
  validation: `const result = validateEmail("ada@"); // { valid: false, message: "Enter an email address in the correct format, like name@example.com" }
const results = validateFiles(files, (file) => validateImageFile(file, { allowedTypes: MY_TYPES }));
if (hasValidationErrors(results)) show(results);`,
  clipboard: `const copied = await copyTextToClipboard(inviteCode);
setLabel(copied ? "Copied" : "Press ⌘C");`,
  file: `downloadBlobAsFile(new Blob([csv], { type: "text/csv;charset=utf-8" }), "orders.csv");`,
  image: `const upload = await compressImage(file, { maxWidth: 1920, quality: 0.8 });
// never wider than 1920 px; without \`type\`, an unresized image that re-encodes larger comes back as the original`,
  storage: `// Any script on the page can read web storage: never store tokens or personal data in it.
setLocalStorageItemWithExpiry("dismissed-banner", true, { expiryMillis: 86_400_000 }); // hide it for a day
const isBannerDismissed = getLocalStorageItemWithExpiry("dismissed-banner", { defaultValue: false }); // false once expired or on the server`,
};

function collapse(text) {
  return text.replace(/\s+/g, " ").trim();
}

/** Strips types from a parameter list for a compact display signature. */
function displayParams(raw) {
  const params = [];
  let depth = 0;
  let current = "";
  for (const char of raw) {
    if ("({[<".includes(char)) depth++;
    if (")}]>".includes(char)) depth--;
    if (char === "," && depth === 0) {
      params.push(current);
      current = "";
    } else current += char;
  }
  if (current.trim()) params.push(current);
  return params
    .map((p) => {
      const trimmed = p.trim();
      if (trimmed.startsWith("{")) return "options";
      const name = trimmed.split(":")[0].split("=")[0].trim().replace("?", "");
      // `(?<!=)=(?!>)` so `=>` in a function-typed param is never read as a default.
      const defaultMatch = trimmed.match(/(?<![=>!<])=(?!>)\s*([^,]+)$/);
      return defaultMatch && !trimmed.includes("{")
        ? `${name} = ${collapse(defaultMatch[1])}`
        : name;
    })
    .join(", ");
}

function parseModule(dir) {
  const entries = [];
  for (const file of readdirSync(dir).sort()) {
    if (!file.endsWith(".ts") || file === "index.ts" || file === "_shared.ts" || file === "_test-helpers.ts") continue;
    if (file.endsWith(".test.ts")) continue;
    const source = readFileSync(join(dir, file), "utf8");
    const exportRe =
      /(?:\/\*\*([\s\S]*?)\*\/\s*)?export (?:async )?(function|const|interface|type) ([A-Za-z0-9_]+)([\s\S]*?)(?=\n\}|\n(?:\/\*\*|export )|$)/g;
    for (const match of source.matchAll(exportRe)) {
      const [, jsdoc = "", kind, name, rest] = match;
      const lines = jsdoc
        .split("\n")
        .map((l) => l.replace(/^\s*\*\s?/, "").trim())
        .filter(Boolean);
      const description = collapse(
        lines
          .filter((l) => !l.startsWith("@"))
          .join(" ")
          .split(/(?<=[.!?])\s/)[0] ?? "",
      );
      const example = lines.find((l) => l.startsWith("@example"))?.slice(9).trim();
      let signature = `\`${name}\``;
      if (kind === "function") {
        const sigMatch = source
          .slice(match.index)
          .match(/export (?:async )?function [A-Za-z0-9_]+(<[^(]+>)?\(([\s\S]*?)\)(?::|\s*\{)/);
        signature = `\`${name}(${sigMatch ? displayParams(collapse(sigMatch[2])) : ""})\``;
      }
      // An overloaded function declares its name several times; list it once, from
      // whichever declaration carries the docblock.
      const existing = entries.find((entry) => entry.name === name);
      if (existing) {
        if (!existing.description && description) {
          Object.assign(existing, { signature, description, example });
        }
        continue;
      }
      entries.push({ name, kind, signature, description, example });
    }
  }
  return entries;
}

function renderModule(title, dir, anchorPrefix) {
  const entries = parseModule(dir);
  const usage = MODULE_USAGE[title];
  const fns = entries.filter((e) => e.kind === "function" || e.kind === "const");
  const types = entries.filter((e) => e.kind === "interface" || e.kind === "type");
  // #### so the two entry-point groups (###) visibly contain their modules.
  let out = `#### \`${anchorPrefix}${title}\`\n\n`;
  if (usage) out += "```ts\n" + usage + "\n```\n\n";
  out += "<details>\n<summary>";
  out += fns.length === 1 ? "1 export</summary>\n\n" : `All ${fns.length} exports</summary>\n\n`;
  for (const e of fns) {
    out += `- **${e.signature}** — ${e.description || "See source."}`;
    if (e.example) out += ` \`${e.example}\``;
    out += "\n";
  }
  if (types.length) {
    out += `\nTypes: ${types.map((t) => `\`${t.name}\``).join(", ")}\n`;
  }
  out += "\n</details>\n\n";
  return out;
}

const rootModules = readdirSync(SRC, { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name !== "browser")
  .map((d) => d.name)
  .sort();
const browserModules = readdirSync(join(SRC, "browser"), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

let api = "## API reference\n\n";
api +=
  "Generated from the source JSDoc — CI fails when it drifts, so what you read here is what the code does.\n\n";
api += "Jump to: " + [...rootModules, ...browserModules.map((m) => `browser/${m}`)].map((m) => `[${m}](#${m.replace("/", "")})`).join(" · ") + "\n\n";
api += "### Universal — `@timonwa/app-utilities`\n\n";
for (const m of rootModules) api += renderModule(m, join(SRC, m), "");
api += "### Browser — `@timonwa/app-utilities/browser`\n\n";
for (const m of browserModules) api += renderModule(m, join(SRC, "browser", m), "browser/");

const readme = readFileSync(README, "utf8");
const START = "<!-- api:start -->";
const END = "<!-- api:end -->";
if (!readme.includes(START) || !readme.includes(END)) {
  console.error("README.md is missing the api markers");
  process.exit(1);
}
const next =
  readme.slice(0, readme.indexOf(START) + START.length) +
  "\n\n" +
  api.trimEnd() +
  "\n\n" +
  readme.slice(readme.indexOf(END));
writeFileSync(README, next);
console.info(
  `README API reference regenerated: ${rootModules.length + browserModules.length} modules`,
);
