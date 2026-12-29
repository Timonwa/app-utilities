// Generates docs/: one reference page per module and an index, read from the source through
// the TypeScript compiler so every signature, option and type matches the code. The pages
// ship in the package. `pnpm docs:generate` writes them; `pnpm docs:check` fails when any
// page differs from what the source would generate, without depending on git state.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import * as prettier from "prettier";
import ts from "typescript";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SRC = join(ROOT, "src");
const DOCS = join(ROOT, "docs");
const CHECK = process.argv.includes("--check");

/** Each module's one-line summary and the hand-written snippet shown at the top of its page. */
const MODULES = {
  array: {
    summary: "Search, sort, group, chunk and compare arrays, always returning a new array.",
    usage: `const upcoming = getArraySortedByKey(events, "startDate");
const visible = getArrayItemsBySearchTerm(upcoming, query, { fields: ["name", "venue"] });
const pages = getArrayChunks(visible, 20); // page-sized slices`,
  },
  async: {
    summary: "Wait for a delay and retry failing work with exponential backoff, both cancellable with an `AbortSignal`.",
    usage: `const data = await retryWithBackoff(() => fetchReport(id), { attempts: 4, shouldRetry: isFetchNetworkError });
await waitForMillis(500, { signal: controller.signal }); // rejects if aborted`,
  },
  bytes: {
    summary: "Format and parse file sizes, convert between units, and turn storage use into a usage level.",
    usage: `formatBytes(file.size); // "4.20 MB"
const limit = parseSizeToBytes("50 MB"); // 52428800
getUsageLevel(getStoragePercent(used, quota)); // "high" -> map to your own colours`,
  },
  cloudinary: {
    summary: "Build and transform Cloudinary delivery URLs (resized, blurred, responsive srcsets) and read public ids back out of them.",
    usage: `const url = buildCloudinaryUrl({ cloudName, publicId, version });
<img src={buildCloudinaryResizedUrl(url, 1024)} srcSet={buildCloudinarySrcset(url)} sizes="(max-width: 768px) 100vw, 768px" />`,
  },
  country: {
    summary: "Look up countries by ISO code, dial code or name, with flags and names in any language.",
    usage: `getCountryByCode("NG")?.flag; // "🇳🇬"
searchCountriesByName(query); // filter a country picker as the user types; accents ignored`,
  },
  crypto: {
    summary: "Hash text, sign and verify HMAC signatures, and compare secrets in constant time, through Web Crypto in Node, browsers and edge runtimes.",
    usage: `if (!isTimingSafeEqual(providedToken, expectedToken)) return notFound(); // no timing leak
const checksum = await hashTextToSha256Hex(payload); // node, browser, and edge`,
  },
  csv: {
    summary: "Build and parse CSV text per RFC 4180, with cells that would run as spreadsheet formulas neutralized.",
    usage: `const csv = buildCsvFromRows([["name", "email"], ...users.map((u) => [u.name, u.email])]); // formula cells neutralized
const rows = parseCsvToRows(upload); // string[][] | null when malformed`,
  },
  currency: {
    summary: "Format money from minor units, convert by ISO 4217 minor units, parse typed amounts, and compute tax and discounts in exact decimals.",
    usage: `formatCurrencyFromMinorUnit(123450, "NGN", { locale: "en-NG" }); // "₦1,234.50"
const amount = parseCurrencyString(input); // number | null — "free" is not 0`,
  },
  date: {
    summary: "Parse, compare, shift and format Dates, ISO strings and millis, in the time zone and locale you choose.",
    usage: `formatDateToRelative(post.createdAt, { locale: "en" }); // "2 hours ago"
const due = addMonthsToDate(new Date(), 1); // clamps: Jan 31 + 1mo = Feb 28/29
getTodayIsoDate({ timeZone: "Africa/Lagos" }); // that zone's calendar date, never UTC-shifted
const startsAt = parseDateTimeLocal(form.startsAt, { timeZone: "Africa/Lagos" }); // Date | null
const maxAge = getSecondsUntilIsoDate(session.expiresAt); // for a cookie; 0 once it has expired`,
  },
  error: {
    summary: "Turn an unknown error of any shape into a message, error code, status code or retry delay you can show or act on.",
    usage: `catch (error) {
  toast.error(formatError(error, { messageForCode: (c) => AUTH_MESSAGES[c] }));
  if (hasErrorStatusCode(error, 429)) await waitForMillis((getErrorRetryAfterSeconds(error) ?? 1) * 1000);
  if (hasErrorCode(error, "auth/user-disabled")) await signOut();
}`,
  },
  firestore: {
    summary: "Read Firestore timestamps in any wire or SDK shape and format them, without importing the Firebase SDK.",
    usage: `const date = parseFirestoreTimestampToDate(doc.createdAt); // any wire/SDK shape, or null
events.sort((a, b) => getFirestoreTimestampSortMillis(a.startsAt) - getFirestoreTimestampSortMillis(b.startsAt));
<input type="datetime-local" value={formatFirestoreTimestampToDateTimeLocal(event.startsAt, { timeZone: "Africa/Lagos" })} />`,
  },
  form: {
    summary: "Read `FormData` values and the first message in a nested form-errors tree.",
    usage: `const message = findFirstErrorMessage(form.formState.errors); // works at any depth
const email = getFormDataString(formData, "email"); // undefined when blank or a file`,
  },
  number: {
    summary: "Format, parse, round and clamp numbers, with locale-aware grouping, percentages and ordinals.",
    usage: `formatCompactNumber(followers, { locale: "en-US" }); // "1.5M"
const price = parseStringToNumber(input); // null for "", never 0`,
  },
  random: {
    summary: "Generate cryptographically random codes, strings, UUIDs and transaction references.",
    usage: `const code = generateReadableCode(); // "K3F7-9TXM", crypto-random, no ambiguous chars
const otp = generateNumericCode(6); // crypto-random too — users redeem these`,
  },
  request: {
    summary: "Read the client's IP address from request headers without trusting the parts a client can set.",
    usage: `const ip = getClientIpFromHeaders(request.headers, { trustedProxyCount: 1 }); // read from the right, not spoofable`,
  },
  string: {
    summary: "Change case, slugify, truncate, mask and clean strings, keeping emoji and every script whole.",
    usage: `convertStringToKebabCase("v2 Rollout"); // "v2-rollout" — digits stay attached
truncateString(title, 60); // never exceeds 60, ellipsis included
maskString(cardNumber); // "••••••••••••4242"`,
  },
  time: {
    summary: "Format durations and clock times, convert between 12- and 24-hour time, and work with `datetime-local` values.",
    usage: `formatMillisToShortDuration(runtime); // "2h 30m"
formatTimeComponentsTo12Hour({ hours: 14, minutes: 30 }); // "2:30 PM"`,
  },
  url: {
    summary: "Build query strings, share and Open Graph image URLs, join URL paths, and keep redirects on your own site.",
    usage: `router.push(getSafeRedirectPath(searchParams.get("redirect"), "/")); // open-redirect safe
getOgImageUrl({ siteUrl, title: post.title }); // cover image or generated OG endpoint
fetch(joinUrlPath(apiBase, "/users") + buildQueryString({ page, tag: tags }, { prefix: true }));`,
  },
  validation: {
    summary: "Form-grade validators for text, numbers, emails, URLs, passwords and files that return `{ valid, message }`, with copy you can replace.",
    usage: `const result = validateEmail("ada@"); // { valid: false, message: "Enter an email address in the correct format, like name@example.com" }
const results = validateFiles(files, (file) => validateImageFile(file, { allowedTypes: MY_TYPES }));
if (hasValidationErrors(results)) show(results);`,
  },
  clipboard: {
    summary: "Copy text to and read text from the clipboard, resolving to a result rather than throwing.",
    usage: `const copied = await copyTextToClipboard(inviteCode);
setLabel(copied ? "Copied" : "Press ⌘C");`,
  },
  file: {
    summary: "Save a `Blob` as a file through the browser's download flow.",
    usage: `downloadBlobAsFile(new Blob([csv], { type: "text/csv;charset=utf-8" }), "orders.csv");`,
  },
  image: {
    summary: "Resize and re-encode an image file in the browser before you upload it.",
    usage: `const upload = await compressImage(file, { maxWidth: 1920, quality: 0.8 });
// never wider than 1920 px; without \`type\`, an unresized image that re-encodes larger comes back as the original`,
  },
  storage: {
    summary: "Read and write `localStorage` and `sessionStorage` as JSON, with optional expiry, safely during server rendering.",
    usage: `// Any script on the page can read web storage: never store tokens or personal data in it.
setLocalStorageItemWithExpiry("dismissed-banner", true, { expiryMillis: 86_400_000 }); // hide it for a day
const isBannerDismissed = getLocalStorageItemWithExpiry("dismissed-banner", { defaultValue: false }); // false once expired or on the server`,
  },
};

const collapse = (text) => text.replace(/\s+/g, " ").trim();

// Docblocks wrap at the code width; Markdown is never hard-wrapped, so each paragraph joins onto one line.
const unwrap = (text) => text.split(/\n\s*\n/).map(collapse).filter(Boolean).join("\n\n");

/** The first sentence of a docblock, for the index. */
function firstSentence(text) {
  return collapse(text.split(/(?<=[.!?])\s/)[0] ?? "");
}

/** GitHub's heading anchor for a heading made of one code span. */
const anchorFor = (name) => name.toLowerCase();

/** Escapes a value for a Markdown table cell. */
const cell = (text) => text.replace(/\|/g, "\\|").replace(/\n/g, " ");

function listModuleDirs() {
  const universal = readdirSync(SRC, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== "browser")
    .map((entry) => ({ name: entry.name, dir: join(SRC, entry.name), browser: false }));
  const browser = readdirSync(join(SRC, "browser"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => ({ name: entry.name, dir: join(SRC, "browser", entry.name), browser: true }));
  const byName = (a, b) => a.name.localeCompare(b.name);
  return [...universal.sort(byName), ...browser.sort(byName)];
}

function createProgram(modules) {
  const configPath = join(ROOT, "tsconfig.json");
  const config = ts.getParsedCommandLineOfConfigFile(configPath, {}, {
    ...ts.sys,
    onUnRecoverableConfigFileDiagnostic: (diagnostic) => {
      throw new Error(ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n"));
    },
  });
  const roots = modules.map((module) => join(module.dir, "index.ts"));
  return ts.createProgram(roots, config.options);
}

function readDocs(checker, node) {
  const signature = ts.isFunctionLike(node) ? checker.getSignatureFromDeclaration(node) : undefined;
  const source = signature ?? checker.getSymbolAtLocation(node.name);
  if (!source) return { text: "", examples: [] };
  const text = unwrap(ts.displayPartsToString(source.getDocumentationComment(checker)));
  const tags = signature ? signature.getJsDocTags() : source.getJsDocTags(checker);
  const examples = tags
    .filter((tag) => tag.name === "example")
    .map((tag) => ts.displayPartsToString(tag.text).trim())
    .filter(Boolean);
  return { text, examples };
}

/** `name<T>(params): Return` from the declaration's own text, so authors' type names survive. */
function signatureText(node, name) {
  const typeParameters = node.typeParameters
    ? `<${node.typeParameters.map((parameter) => collapse(parameter.getText())).join(", ")}>`
    : "";
  const parameters = node.parameters.map((parameter) => collapse(parameter.getText())).join(", ");
  const returnType = node.type ? `: ${collapse(node.type.getText())}` : "";
  return `${name}${typeParameters}(${parameters})${returnType}`;
}

/** Where to read about a platform type a public interface extends. */
const PLATFORM_TYPE_DOCS = {
  "Intl.DateTimeFormatOptions":
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat#options",
  "Intl.NumberFormatOptions":
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat#options",
};

// A member with no declaration (from a mapped type) still belongs to this interface.
const isDeclaredInSource = (property) =>
  !property.declarations?.length ||
  property.declarations.some((node) => node.getSourceFile().fileName.startsWith(SRC));

function readInterface(checker, symbol, declaration) {
  const type = checker.getDeclaredTypeOfSymbol(symbol);
  // Members a platform type contributes (every Intl.DateTimeFormatOptions field) are named
  // once as "also accepts", not listed undocumented row by row.
  const platformBases = (declaration.heritageClauses ?? [])
    .flatMap((clause) => clause.types)
    .map((base) => collapse(base.expression.getText()))
    .filter((name) => Object.hasOwn(PLATFORM_TYPE_DOCS, name));
  const properties = checker.getPropertiesOfType(type).filter(isDeclaredInSource).map((property) => {
    const node = property.valueDeclaration ?? property.declarations?.[0];
    // A method member reads as its call signature, not as its return type.
    const typeText =
      node && ts.isMethodSignature(node)
        ? `(${node.parameters.map((parameter) => collapse(parameter.getText())).join(", ")}) => ${node.type ? collapse(node.type.getText()) : "void"}`
        : node && "type" in node && node.type
          ? collapse(node.type.getText())
          : checker.typeToString(checker.getTypeOfSymbol(property));
    return {
      name: property.getName(),
      type: typeText,
      optional: (property.flags & ts.SymbolFlags.Optional) !== 0,
      doc: collapse(ts.displayPartsToString(property.getDocumentationComment(checker))),
    };
  });
  return { properties, platformBases, doc: readDocs(checker, declaration) };
}

function renderPlatformBases(bases) {
  return bases
    .map((name) => `It also accepts every option of [\`${name}\`](${PLATFORM_TYPE_DOCS[name]}), passed to Intl.\n\n`)
    .join("");
}

function readModule(program, checker, module) {
  const sourceFile = program.getSourceFile(join(module.dir, "index.ts"));
  const moduleSymbol = sourceFile && checker.getSymbolAtLocation(sourceFile);
  if (!moduleSymbol) throw new Error(`No module symbol for ${module.dir}`);
  const functions = [];
  const constants = [];
  const types = [];
  for (const exported of checker.getExportsOfModule(moduleSymbol)) {
    const symbol =
      exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
    const name = exported.getName();
    const declarations = symbol.declarations ?? [];
    const functionDeclarations = declarations.filter(ts.isFunctionDeclaration);
    if (functionDeclarations.length > 0) {
      // Overloads: show each overload signature, documented by whichever declaration has a docblock.
      const overloads = functionDeclarations.filter((node) => !node.body);
      const shown = overloads.length > 0 ? overloads : functionDeclarations;
      const documented =
        functionDeclarations.map((node) => readDocs(checker, node)).find((doc) => doc.text) ??
        readDocs(checker, functionDeclarations[0]);
      functions.push({
        name,
        signatures: shown.map((node) => signatureText(node, name)),
        ...documented,
      });
      continue;
    }
    const declaration = declarations[0];
    if (!declaration) continue;
    if (ts.isVariableDeclaration(declaration)) {
      const typeText = declaration.type
        ? collapse(declaration.type.getText())
        : checker.typeToString(checker.getTypeOfSymbol(symbol));
      constants.push({ name, type: typeText, ...readDocs(checker, declaration) });
    } else if (ts.isInterfaceDeclaration(declaration)) {
      types.push({ name, kind: "interface", ...readInterface(checker, symbol, declaration) });
    } else if (ts.isTypeAliasDeclaration(declaration)) {
      types.push({
        name,
        kind: "alias",
        definition: collapse(declaration.type.getText()),
        doc: readDocs(checker, declaration),
      });
    }
  }
  const byName = (a, b) => a.name.localeCompare(b.name);
  return {
    functions: functions.sort(byName),
    constants: constants.sort(byName),
    types: types.sort(byName),
  };
}

function renderOptionsTable(properties, label = "Option") {
  const described = properties.some((property) => property.doc);
  let out = described
    ? `| ${label} | Type | Description |\n| --- | --- | --- |\n`
    : `| ${label} | Type |\n| --- | --- |\n`;
  for (const property of properties) {
    const optional = property.optional ? " (optional)" : "";
    const row = `| \`${property.name}\` | \`${cell(property.type)}\`${optional} |`;
    out += described ? `${row} ${cell(property.doc)} |\n` : `${row}\n`;
  }
  return out;
}

function renderType(type) {
  let out = `### \`${type.name}\`\n\n`;
  const doc = type.doc?.text;
  if (doc) out += `${doc}\n\n`;
  if (type.kind === "alias") {
    // A long union (every country code) is unreadable inline; the declarations carry it.
    out +=
      type.definition.length <= 240
        ? `\`\`\`ts\ntype ${type.name} = ${type.definition};\n\`\`\`\n\n`
        : `A union type too long to list here; your editor shows it from the package's type declarations.\n\n`;
  } else if (type.properties.length > 0) {
    out += renderOptionsTable(type.properties, "Property");
    out += "\n";
    out += renderPlatformBases(type.platformBases);
  }
  return out;
}

function renderModulePage(module, data) {
  const meta = MODULES[module.name];
  if (!meta) throw new Error(`Add a summary and usage snippet for the "${module.name}" module`);
  const entry = module.browser ? "@timonwa/app-utilities/browser" : "@timonwa/app-utilities";
  const back = module.browser ? "../README.md" : "README.md";
  const typesByName = new Map(data.types.map((type) => [type.name, type]));
  const shownTypes = new Set();

  let out = `# \`${module.browser ? "browser/" : ""}${module.name}\`\n\n`;
  out += `[← All modules](${back})\n\n`;
  out += `${meta.summary} Import from \`${entry}\`.\n\n`;
  out += `A typical use:\n\n\`\`\`ts\n${meta.usage}\n\`\`\`\n\n`;
  out += `## Functions\n\n`;
  out += data.functions.map((fn) => `[\`${fn.name}\`](#${anchorFor(fn.name)})`).join(" · ");
  out += "\n\n";

  for (const fn of data.functions) {
    out += `### \`${fn.name}\`\n\n`;
    if (fn.text) out += `${fn.text}\n\n`;
    out += `\`\`\`ts\n${fn.signatures.join("\n")}\n\`\`\`\n\n`;
    const optionsName = `${fn.name[0].toUpperCase()}${fn.name.slice(1)}Options`;
    const options = typesByName.get(optionsName);
    if (options?.kind === "interface" && options.properties.length > 0) {
      out += `Its options, \`${optionsName}\`:\n\n${renderOptionsTable(options.properties)}\n`;
      out += renderPlatformBases(options.platformBases);
      shownTypes.add(optionsName);
    }
    if (fn.examples.length > 0) {
      out += `${fn.examples.length === 1 ? "Example" : "Examples"}:\n\n\`\`\`ts\n${fn.examples.join("\n")}\n\`\`\`\n\n`;
    }
  }

  if (data.constants.length > 0) {
    out += `## Constants\n\n`;
    for (const constant of data.constants) {
      out += `### \`${constant.name}\`\n\n`;
      if (constant.text) out += `${constant.text}\n\n`;
      out += `\`\`\`ts\nconst ${constant.name}: ${constant.type};\n\`\`\`\n\n`;
    }
  }

  const otherTypes = data.types.filter((type) => !shownTypes.has(type.name));
  if (otherTypes.length > 0) {
    out += `## Types\n\n`;
    for (const type of otherTypes) out += renderType(type);
  }
  return out;
}

function renderIndex(modules) {
  let out = "# API reference\n\n[← Back to the README](../README.md)\n\n";
  out +=
    "Every function in `@timonwa/app-utilities`, grouped by module. Each module's page gives every function's signature, options, behaviour and examples. The pages are generated from the source, so they match the version you installed; you can also read them in `node_modules/@timonwa/app-utilities/docs/`.\n\n";
  const sections = [
    {
      title: "Universal: `@timonwa/app-utilities`",
      intro: "These run anywhere: Node, browsers, edge runtimes and React Native.",
      modules: modules.filter((module) => !module.browser),
    },
    {
      title: "Browser: `@timonwa/app-utilities/browser`",
      intro:
        "These use browser APIs. Each one checks that its API exists, so an import during server rendering returns a safe value instead of throwing.",
      modules: modules.filter((module) => module.browser),
    },
  ];
  for (const section of sections) {
    out += `## ${section.title}\n\n${section.intro}\n\n`;
    for (const module of section.modules) {
      const path = `${module.browser ? "browser/" : ""}${module.name}.md`;
      out += `### [\`${module.browser ? "browser/" : ""}${module.name}\`](${path})\n\n`;
      out += `${MODULES[module.name].summary}\n\n`;
      out += "| Function | What it does |\n| --- | --- |\n";
      for (const fn of module.data.functions) {
        out += `| [\`${fn.name}\`](${path}#${anchorFor(fn.name)}) | ${cell(firstSentence(fn.text))} |\n`;
      }
      out += "\n";
    }
  }
  return out;
}

async function format(markdown, path) {
  const options = (await prettier.resolveConfig(path)) ?? {};
  return prettier.format(markdown, { ...options, filepath: path });
}

const modules = listModuleDirs();
const program = createProgram(modules);
const checker = program.getTypeChecker();
for (const module of modules) module.data = readModule(program, checker, module);

const pages = new Map();
pages.set(join(DOCS, "README.md"), renderIndex(modules));
for (const module of modules) {
  const path = join(DOCS, ...(module.browser ? ["browser"] : []), `${module.name}.md`);
  pages.set(path, renderModulePage(module, module.data));
}
for (const [path, markdown] of pages) pages.set(path, await format(markdown, path));

function listExisting(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? listExisting(join(dir, entry.name)) : [join(dir, entry.name)],
  );
}

if (CHECK) {
  const stale = [];
  for (const [path, markdown] of pages) {
    if (!existsSync(path) || readFileSync(path, "utf8") !== markdown) stale.push(path);
  }
  for (const path of listExisting(DOCS)) if (!pages.has(path)) stale.push(path);
  if (stale.length > 0) {
    console.error(
      `docs/ is out of date; run pnpm docs:generate. Stale: ${stale.map((path) => relative(ROOT, path)).join(", ")}`,
    );
    process.exit(1);
  }
  console.info(`docs/ is up to date: ${pages.size} pages`);
} else {
  rmSync(DOCS, { recursive: true, force: true });
  for (const [path, markdown] of pages) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, markdown);
  }
  console.info(`docs/ regenerated: ${pages.size} pages`);
}
