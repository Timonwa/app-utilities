# AGENTS.md — @timonwa/app-utilities

A public npm library of typed helper functions for app work (formatting, dates and time zones, strings, money, files, validation). It has a universal entry and a `/browser` entry, and `date-fns` is its one runtime dependency.

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the contributor workflow; this file adds what an agent needs on top of it.

## Commands

Install with the Node version in `.nvmrc` (26); `engineStrict` in `pnpm-workspace.yaml` fails the install on a Node a dev tool doesn't support:

```bash
corepack enable          # pnpm 11, as pinned in packageManager
pnpm install
pnpm test                # vitest, every test under TZ=UTC and TZ=America/New_York, shuffled
pnpm typecheck           # tsc --noEmit
pnpm lint                # Biome for code and JSON; pnpm lint:fix applies fixes and sorts barrels
pnpm format:md           # Prettier for Markdown; pnpm format:md:check only checks
pnpm build               # tsdown → dist/ (ESM and CJS, two entries)
pnpm docs:generate       # regenerates docs/ from the source; pnpm docs:check fails when it's stale
pnpm verify              # typecheck, lint, format:md:check, test, build, publint, attw, docs:check; CI runs the same
pnpm changeset           # records a release note
```

Run `pnpm verify` before committing. The pre-commit hook only runs Biome on staged `.ts` and `.json` files and Prettier on staged `.md` files.

## Structure

```txt
src/
  index.ts               universal entry: composes the module barrels with export *
  <module>/              one folder per subject (array, date, string, url, …)
    <function-name>.ts   one exported function, its options type and its JSDoc
    <function-name>.test.ts
    _shared.ts           helpers the module shares; no barrel exports it
    _test-helpers.ts     test-only fakes; no barrel exports it
    index.ts             one explicit export line per file, alphabetical, types inline
  browser/
    index.ts             /browser entry: anything touching window, document, navigator or storage
    <module>/            same layout
docs/                    generated API reference, shipped in the package; never edited by hand
scripts/generate-docs.mjs   builds docs/ through the TypeScript compiler; holds each module's summary and usage snippet
.changeset/              pending release notes
```

- A function goes in `src/<module>/` unless it touches a browser global; only then in `src/browser/<module>/`, where it still checks the API exists so a server render returns a safe value.
- A new module needs a line in its entry barrel and an entry in `MODULES` in `scripts/generate-docs.mjs`.
- `export *` appears only in the two entry barrels.

## Conventions

### Scope

- A helper solves a problem that keeps coming up in real apps and stays generic: ids, paths, thresholds, allowed types and copy are options with public defaults, never values from one product.
- Before adding one, check the platform (Intl, `URL`, Web Crypto, `structuredClone`) and the established libraries (date-fns, es-toolkit) for an existing answer. Add a runtime dependency only where hand-rolling would be a mistake, such as calendar maths.

### Code

- More than two parameters means an options object: `fn(value, options)` or `fn(value, required, options)`.
- `null` and `undefined` are accepted everywhere, including a `null` options argument, and read as empty. Inputs are never mutated.
- Output a person reads takes a `locale`; anything calendar-dependent takes a `timeZone`. English-only output keeps English as its default; Intl formatters default to the runtime's locale. An invalid locale falls back to the runtime's, except where the function documents another fallback (the casing helpers use locale-independent casing; `getCountryDisplayName` uses the English name).
- Feature-detect Intl APIs inside the function, never at module load (`sideEffects: false`), and fall back to English where one is missing: React Native's Hermes has no `PluralRules`, `RelativeTimeFormat`, `DurationFormat`, `Segmenter` or `DisplayNames`.
- Return semantic values (`"critical"`, `{ from, to }`), never class names, components or UI copy.
- Regexes on user input are linear: anchored, bounded, no nested or overlapping repeats. Trim a run of one character with a loop, not `/x+$/`.
- Objects built from user keys use `Map` or `Object.hasOwn`, so `__proto__` can't reach the prototype.
- Write invisible characters (U+2028, U+2029, U+2068, U+2069, U+FEFF, U+00A0, U+00AD) as `\u` escapes.

### Naming

- Every export starts with a verb, then its subject: `convertBytesToMegabytes`, `waitForMillis`. Full words, except `Millis`; acronyms are camel-cased (`Url`, `Iso`, `Csv`, `Hmac`).
- Files are the function name in kebab case: `getClientIpFromHeaders` → `get-client-ip-from-headers.ts`.
- Options types are `interface <FunctionName>Options`; validator copy types are `<FunctionName>Messages`.
- Mirror a sibling's name where one exists: `buildCsvFromRows` / `parseCsvToRows`.
- The verb is a contract:

| Verb                           | Contract                                                                           |
| ------------------------------ | ---------------------------------------------------------------------------------- |
| `parse<X>`                     | text to a typed value; returns `T \| null` and never guesses                       |
| `format<X>`                    | display text; degrades to `""` or a fallback and never throws                      |
| `convert<X>To<Y>`              | exact and lossless; `convertCurrencyToMinorUnit` alone rounds, half away from zero |
| `build<X>` / `create<X>`       | constructs a composite (URL, slug, CSV, query string)                              |
| `get<X>` / `extract<X>From<Y>` | synchronous derive; `extract` returns `T \| undefined`                             |
| `is<X>` / `has<X>`             | boolean predicate, never throws                                                    |
| `validate<X>`                  | form-grade check returning `{ valid, message? }`, with a `messages` option         |
| `verify<X>`                    | security check returning `false` on any failure, never throws                      |

### Tests

- One `<function-name>.test.ts` beside each file, importing through `./index.js`.
- Cover the edges: empty, `null`, `NaN`, negative, zero, huge values, emoji, other scripts and invalid input.
- Deterministic: fake timers for anything that waits, mocked `Math.random`, an explicit locale, no network or file I/O. Compute expected non-English Intl output with Intl itself rather than pinning bytes.
- A test must pass under both time-zone projects in `vitest.config.ts` and in any order: the suite runs shuffled.
- Prove a parser of untrusted text is linear with an input a quadratic regex would never finish (200,000 repeated characters), never with a wall-clock bound.
- Simulate a missing Intl API by copying `Intl`'s property descriptors and deleting one member (`stubIntlWithout` in `src/date/_test-helpers.ts`). `{ ...Intl }` copies nothing: its members aren't enumerable.

### Docs

- Every export has a JSDoc block directly above it. Its first sentence stands alone, because `docs/README.md` shows only that sentence; the rest states defaults and edge behaviour. Each `@example` shows its output in a comment.
- Give an option or type member a doc comment when its name and type don't say everything (a default, a unit, an edge case); the generated tables and editors show it.
- Inline comments explain a non-obvious why in one line and never restate the code.
- `docs/` is generated by `pnpm docs:generate`; never edit it by hand. Hand-written docs are `README.md`, `CONTRIBUTING.md` and the summaries and snippets in `scripts/generate-docs.mjs`.
- Write to the reader as "you", in the present tense; put a sentence before every code block; never hard-wrap Markdown.

### Release notes

- Any change to the published package needs a changeset, written from the user's side. Below 1.0, a breaking change is a minor bump and says it breaks.
- Spell out every behaviour change, rename and removal as before → after, with what the user must change. There are no deprecated aliases: a rename removes the old name.

## Language

- Oxford spelling: `-ize` endings in identifiers and prose (`normalize`, `localized`), British otherwise (`colour`, `behaviour`, `honours`).
- "Entry" means one of the two published entry points, `@timonwa/app-utilities` and `/browser`. "Module" is a folder under `src/`.

## Recorded choices

- File naming: one kebab-case file per function, the layout es-toolkit and date-fns use, so each function tree-shakes on its own.
- Object types: options and argument shapes are `interface`, so every public options type reads the same. Unions and aliases are `type`.
- Comments: option fields and type members carry doc comments where their name and type don't say everything, because editors and the generated reference show them.
- CI: one `verify` job runs the whole gate in order, plus `test-oldest-node` and `changeset`.
- Branches: `main` is the only long-lived branch; work goes `type/short-description` → pull request into `main`.

## Workflow

- Branch from `main` and open a pull request. A ruleset on `main` requires a pull request and a passing `verify` check on a branch that's up to date with `main`, and blocks force-pushes.
- Commits follow Conventional Commits: `type(scope): subject`, with types `feat`, `fix`, `docs`, `refactor`, `test`, `build`, `ci` or `chore`; lowercase imperative subject, no full stop, at most three body lines, every line under 100 characters.
- Commit a function with its tests and the regenerated `docs/`, so each commit builds and can be reverted on its own.

A pull request needs:

- `pnpm verify` passing.
- A changeset for any change consumers will notice.
- Tests for the edges, not only the main path.

Every check runs before a merge, never after. CI runs `verify` (the same steps as `pnpm verify`), `test-oldest-node` (the tests on Node 24) and `changeset` (fails when published source in `src/` changes without a changeset; tests and `_test-helpers.ts` don't count).

### Releases (maintainers)

- Merging a pull request with changesets makes the Release workflow open a "chore(release): version packages" pull request. GitHub starts no workflow from a pull request a workflow's token opened, so the Release workflow dispatches CI on it; merge it once `verify` passes.
- On merge, the Release workflow publishes to npm through Trusted Publishing, with provenance. It restores no cache and persists no git credential.
- Every export is public API that other projects depend on: a rename, removal or behaviour change is a breaking change, and its changeset says what to write instead.

## Never

- Touch `window`, `document`, `navigator` or web storage outside `src/browser/`.
- Add a top-level side effect; `package.json` declares `"sideEffects": false`.
- Export a module's `_shared.ts` or `_test-helpers.ts` from its barrel.
- Edit `docs/` by hand.
- Commit to `main`, force-push, or skip hooks with `--no-verify`.
- Publish with `npm publish` by hand; releases go only through the Release workflow.
- Merge with a repository admin's bypass, or change the repository's settings or rulesets.

## Troubleshooting

- `pnpm docs:check` fails → run `pnpm docs:generate` and commit `docs/`.
- A function is missing from `docs/` → its JSDoc isn't directly above `export function`, or it isn't exported from its module's `index.ts`.
- A test fails only sometimes → rerun with the seed the failing run printed: `pnpm vitest run --sequence.seed=<seed>`.
- A test passes in UTC and fails in New York → a date-only string is being read as UTC, or the code ignores daylight saving time.
- `pnpm install` fails with an engine error → switch to the Node version in `.nvmrc`.
- The version pull request shows `verify` pending → check that the Release workflow's dispatch step ran.
- A security advisory in a transitive dev dependency → `pnpm update --depth Infinity <package>`; if it stays, report it in the pull request.
- Editing a file with non-ASCII text (the country list) → use the Edit tool or Node with UTF-8; `perl` and `sed -i` in byte mode corrupt it.
