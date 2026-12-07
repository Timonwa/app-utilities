# AGENTS.md — @timonwa/app-utilities

A public npm library of typed helper functions for app work — formatting, parsing and small data plumbing JavaScript doesn't ship — used by other packages (including @timonwa/react-hooks) and apps.

Read [CONTRIBUTING.md](CONTRIBUTING.md) before adding a function. If `_private/DESIGN.md` exists locally, it holds the full rationale behind the rules below; this file states the rules themselves, because `_private/` is not in the repo.

## Commands

```bash
corepack enable          # gets the pnpm version package.json pins
pnpm install
pnpm test                # vitest run
pnpm test:watch
pnpm typecheck           # tsc --noEmit
pnpm lint                # biome check .
pnpm lint:fix            # biome check --write . (formats and sorts barrels)
pnpm format:md           # Prettier for Markdown; pnpm format:md:check only checks
pnpm build               # tsdown → dist/ (esm + cjs, two entries)
pnpm docs:api            # regenerates the API reference in README.md from JSDoc, then formats it
pnpm verify              # the full CI gate: typecheck, lint, Markdown format, test, build, publint, attw, README freshness
pnpm changeset           # records a version bump for anything that affects the published package
```

Before committing: `pnpm verify`.

## Structure

```txt
src/
  index.ts               universal entry — composes the module barrels with export *
  <module>/              one folder per subject (array, date, string, url, …)
    <function-name>.ts   one exported function, its options type, its JSDoc
    <function-name>.test.ts
    _shared.ts           helpers the module shares; never exported from the barrel
    index.ts             one explicit export line per file, alphabetical
  browser/
    index.ts             /browser entry — anything touching window, document, navigator or localStorage
    <module>/            same layout as above
scripts/generate-readme-api.mjs   builds README's API reference; holds one usage snippet per module (MODULE_USAGE)
.changeset/              pending version bumps
```

- A function goes in `src/<module>/` unless it touches a browser global; only then does it go in `src/browser/<module>/`, and it still guards for the global being absent so a server import degrades instead of throwing.
- A new module needs a line in the entry barrel (`src/index.ts` or `src/browser/index.ts`) and a `MODULE_USAGE` snippet in `scripts/generate-readme-api.mjs`.
- `export *` appears only in the two entry barrels. Module barrels list each export by name, types inline (`export { type FooOptions, foo } from "./foo.js";`), and `pnpm lint:fix` keeps them sorted.

## Conventions

### Naming

- Every export starts with a verb and then names its subject: `convertBytesToMegabytes`, `waitForMillis`, `parseCsvToRows`. A bare verb (`delay`, `parse`) is not a name.
- Full words, except the package's established `Millis`; acronyms are camel-cased (`Url`, `Iso`, `Uuid`, `Ip`, `Hmac`, `Csv`).
- File names are the function name in kebab-case: `getClientIpFromHeaders` → `get-client-ip-from-headers.ts`.
- Options types are named `<FunctionName>Options`.
- Name a function as the mirror of its sibling when one exists: `buildCsvFromRows` / `parseCsvToRows`, `splitFullName` / `joinFullName`, `parseDateTimeLocal` / `formatDateToDateTimeLocal`.

### Verb contracts

| Verb                           | Contract                                                                                                                                       |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `parse<X>`                     | string to typed value; returns `T \| null` and never guesses — an ambiguous input is `null` unless an option opts into a choice                |
| `format<X>`                    | for display; returns a string, degrades to `""` or a fallback, never throws                                                                    |
| `convert<X>To<Y>`              | exact and lossless; never rounds — except `convertCurrencyToMinorUnit`, which rounds half away from zero because minor units are whole numbers |
| `build<X>` / `create<X>`       | constructs a composite (URL, slug, CSV, query string)                                                                                          |
| `get<X>` / `extract<X>From<Y>` | synchronous derive; `extract` returns `T \| undefined`                                                                                         |
| `is<X>` / `has<X>`             | boolean predicate, never throws                                                                                                                |
| `validate<X>`                  | form-grade check returning `{ valid, message? }`                                                                                               |
| `verify<X>`                    | security check returning `false` on any failure, never throws                                                                                  |

### Function design

- More than two parameters means an options object (`fn(value, options)` or `fn(value, required, options)`).
- `null` and `undefined` inputs are tolerated everywhere and read as empty. Inputs are never mutated.
- Locale and time zone are explicit parameters. A locale may default to the runtime's; a new function whose result depends on a time zone requires it (the older local-time functions keep their runtime default).
- Product choices (ids, paths, thresholds, allowed types, copy) are parameters with public defaults, never hardcoded. No product nouns in names.
- Return semantic values (`"critical"`, `{ from, to }`), never class names, components or UI copy.
- Regexes on user input must be linear: anchored, bounded quantifiers, no nested or overlapping repeats. Trim runs of a character with a loop, not `/x+$/`.
- Objects built from user keys use `Map` or `Object.hasOwn`, never bare property lookup, so `__proto__` and `constructor` can't reach the prototype.
- Write invisible characters (U+2028, U+2029, U+FEFF, U+00A0, U+00AD) as `\u` escapes in source, never as the raw character.

### JSDoc and comments

- Every export has a JSDoc block. `pnpm docs:api` turns it into README: the first sentence becomes the description and the first `@example` line becomes the example, so the first sentence must stand alone and every `@example` fits on one line.
- The prose part of a docblock is 5 lines at most; state defaults and edge behaviour there.
- No comments on individual option fields or type members — the function's docblock covers them.
- Inline comments explain a non-obvious why in one line; never restate the code.
- Never edit README between `<!-- api:start -->` and `<!-- api:end -->`; change the JSDoc or `MODULE_USAGE` and run `pnpm docs:api`.

### Tests

- One `<function-name>.test.ts` beside each file, importing through `./index.js`.
- Cover the edges, not only the happy path: empty, `null`, `NaN`, negative, zero, huge values, unicode and invalid input.
- Deterministic by construction: fake timers for anything that waits, `Math.random` mocked, an explicit locale, and no real network or file I/O.
- Every test runs twice, under `TZ=UTC` and `TZ=America/New_York` (the two projects in `vitest.config.ts`), so a test must pass in both — that is what catches date-only strings read as UTC and DST mistakes.
- Prove a parser of untrusted strings is linear with an input a quadratic regex would never finish (e.g. 200 000 repeated characters), never with a wall-clock bound — the test timeout catches the regression.
- Tests run in random order (`sequence.shuffle` in `vitest.config.ts`), so each one must be order-independent; reproduce an order-dependent failure with `pnpm vitest run --sequence.seed=<n>`.

### Dependencies

- `date-fns` is the only runtime dependency. Add one only when hand-rolling would be a mistake (calendar maths), never for a one-line wrapper. Prefer the platform: Intl, URL, Web Crypto, `structuredClone`.

## Language

- Oxford spelling: `-ize` endings in identifiers and prose (`normalize`, `serialized`, `localized`), British otherwise (`colour`, `behaviour`, `honours`, `labelled`).

## Workflow

- Branch from `main`; open a PR against `main`.
- Commits follow Conventional Commits: `type(scope): subject`, with types `feat`, `fix`, `docs`, `test`, `chore`, `ci`.
- The pre-commit hook runs lint-staged: Biome on staged `.ts` and `.json` files, Prettier on staged `.md` files.
- Any change to the published package needs a changeset: patch for a fix, minor for a new function or option, major for a breaking change. A behaviour change is called out in the changeset text.
- Every check runs before a merge, never after. CI runs two checks on a pull request: `verify`, the same steps as `pnpm verify`, which the `main` ruleset requires on a branch up to date with `main`; and `changeset`, which fails when published source in `src/` changes without a changeset (an internal-only change passes with `pnpm changeset --empty`).
- Merging a pull request with changesets makes the Release workflow open a "chore(release): version packages" pull request. GitHub starts no workflow from a pull request a workflow token opened, so the Release workflow dispatches CI on it; merge it once `verify` passes.
- On merge, the Release workflow publishes to npm through Trusted Publishing, with provenance. It restores no cache and persists no git credential. Never publish with `npm publish` by hand.

## Deviations from the house standards

- File naming: one kebab-case file per function (`format-bytes.ts`), not the house `<domain>.<kind>.ts` suffixes — the es-toolkit and date-fns layout a tree-shakeable library needs.
- CI: one `verify` job runs the whole gate in order, plus a `changeset` reminder, instead of the house split into parallel format/lint/build/test jobs — a single small package gains nothing from the split.
- Branches: `main` is the only long-lived branch; work goes `type/short-description` → PR into `main`, with no `dev`/`staging` tiers.
- Object types: options and argument shapes are `interface` (`FormatErrorOptions`, `ParseDateTimeLocalOptions`), not the house `type` preference — every existing export uses `interface`, and switching one by one would make the public types inconsistent. Unions and aliases stay `type`.

## Never

- Never ship a rename, removal or behaviour change without a changeset line that says what changed (before → after) — @timonwa/react-hooks imports `copyTextToClipboard` and `findFirstErrorMessage`, and apps import the rest.
- Never touch `window`, `document`, `navigator` or `localStorage` outside `src/browser/`.
- Never add a top-level side effect; `package.json` declares `"sideEffects": false`.
- Never export a module's `_shared.ts` from its barrel.
- Never commit `_private/`.

## Troubleshooting

- The version pull request shows `verify` pending → check that the Release workflow's dispatch step ran.
- `pnpm verify` fails at its last step, `git diff --exit-code README.md`, whenever README has uncommitted changes — expected before you commit. Confirm freshness by running `pnpm docs:api` twice and checking the second run changes nothing.
- A function missing from README's API reference: its JSDoc block isn't directly above `export function`, or it lives in `_shared.ts`.
