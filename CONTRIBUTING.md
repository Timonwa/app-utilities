# Contributing

Bug reports, fixes and new functions are all welcome. For anything bigger than a small fix, open an issue first, so the shape is agreed before you write the code.

## Set up

You need Node and pnpm:

- **Node:** the version in `.nvmrc` (26), which CI uses. Node 24 also works. `pnpm install` fails on a Node older than a development tool supports, because `pnpm-workspace.yaml` sets `engineStrict`. The published package supports Node 24 and later.
- **pnpm:** version 11, the major the repo pins in `packageManager`. Run `corepack enable` to get it.

Install the dependencies:

```bash
pnpm install
```

Then run the full check, the same one CI runs:

```bash
pnpm verify
```

## Scripts

These are the commands you'll use while working:

| Command              | What it does                                                                                                            |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `pnpm test`          | Runs the tests once, under `TZ=UTC` and `TZ=America/New_York`. `pnpm test:watch` reruns them on change.                 |
| `pnpm typecheck`     | Type-checks the source with `tsc --noEmit`.                                                                             |
| `pnpm lint`          | Checks formatting and lint rules for code and JSON with Biome. `pnpm lint:fix` applies the fixes and sorts the barrels. |
| `pnpm format:md`     | Formats every Markdown file with Prettier. `pnpm format:md:check` only checks.                                          |
| `pnpm build`         | Builds both entries into `dist/` with tsdown.                                                                           |
| `pnpm check:publish` | Checks the package manifest with publint.                                                                               |
| `pnpm check:exports` | Checks both entries resolve for `import` and `require`, with attw.                                                      |
| `pnpm docs:generate` | Regenerates the API reference in `docs/` from the source. `pnpm docs:check` fails when it's out of date.                |
| `pnpm verify`        | Runs typecheck, lint, the Markdown check, test, build, check:publish, check:exports and docs:check in order.            |
| `pnpm changeset`     | Records a release note for your change.                                                                                 |

The pre-commit hook runs Biome on staged `.ts` and `.json` files, and Prettier on staged `.md` files. It doesn't run the tests, so run `pnpm verify` before you push.

Every test runs twice, once in UTC and once in New York, which catches a date-only string read as UTC and a mistake around daylight saving time. The tests also run in a random order, which exposes a test that only passes because an earlier one left state behind. Each run prints its seed; to repeat a failing order, pass that seed:

```bash
pnpm vitest run --sequence.seed=1796662107928
```

## What gets accepted

- **Generic helpers any app can use.** Nothing tied to one product: allowed file types, thresholds, endpoints and messages are options with defaults, never values from one app.
- **Universal by default.** A new function goes in `src/` and must run anywhere: Node, browsers, edge runtimes and React Native. Only a function that touches `window`, `document`, `navigator` or `localStorage` goes in `src/browser/`, and it checks that the API exists, so a call during server rendering returns a safe value instead of throwing.
- **Locale and time zone come from the caller.** Output a person reads takes a `locale`, and anything that depends on the calendar takes a `timeZone`. Where an Intl API is missing, as on React Native's Hermes, fall back to English rather than throw.
- **Platform first.** Use Intl, `URL`, Web Crypto and `structuredClone` before a dependency. `date-fns` is the only runtime dependency; wrapping a dependency is fine when it adds something, such as a better name or a safer default.

## Add a function

1. Create one file per function, named after it in kebab case, in the module folder it belongs to. For example, `maskString` lives in `src/string/mask-string.ts`. Helpers a module shares go in its `_shared.ts`, which no barrel exports.
2. Put a JSDoc block on the exported function. Its first sentence must stand on its own, because the API reference index shows only that sentence. State the defaults and edge behaviour, and add an `@example` with its output in a comment.
3. Take more than two parameters as an options object, exported as `<FunctionName>Options`. Give an option a doc comment when its name and type don't say everything, such as its default or unit; editors show it on hover. Accept `null` and `undefined` everywhere.
4. Export the function and its types from the module's `index.ts`, one line per file, in alphabetical order. `pnpm lint:fix` sorts them.
5. Write the tests beside it, as `mask-string.test.ts`. The [tests section](#write-the-tests) says how.
6. Run `pnpm docs:generate` and commit the updated `docs/`.

A new module also needs a line in `src/index.ts` (or `src/browser/index.ts`) and a summary and usage snippet in `MODULES` in `scripts/generate-docs.mjs`.

### Name things

- Start with a verb, then the subject: `convertBytesToMegabytes`, not `toMB`. Use full words, except `Millis`, and camel-case acronyms: `Url`, `Iso`, `Csv`.
- The verb carries a promise:
  - `parse*` returns the value or `null` and never guesses.
  - `format*` returns display text and gives `""` or a fallback instead of throwing.
  - `convert*` is exact and never rounds; `convertCurrencyToMinorUnit` is the one exception.
  - `extract*` returns `undefined` when there's nothing to extract.
  - `is*` and `has*` return a boolean and never throw.
  - `validate*` returns `{ valid, message }`.
  - `verify*` returns `false` on any failure.
- Name a function as the mirror of its sibling where one exists: `buildCsvFromRows` and `parseCsvToRows`.

### Write the tests

- Import from the module's barrel, `./index.js`.
- Cover the edges, not only the main path: empty, `null`, `NaN`, negative, zero, huge values, emoji and other scripts, and invalid input.
- Keep tests deterministic: fake timers for anything that waits, a mocked `Math.random`, an explicit locale, and no network or file access.
- Prove a parser of untrusted text runs in linear time with an input a slow regex would never finish, such as 200,000 repeated characters.
- To test a missing Intl API, remove only that member: copy `Intl`'s property descriptors and delete the one you're testing. Spreading `Intl` copies nothing, because its members aren't enumerable.

### Document it

- The pages in `docs/` are generated from the source by `scripts/generate-docs.mjs`: each function's signature, its JSDoc, its options and its examples. Never edit them by hand; change the JSDoc and run `pnpm docs:generate`.
- Write to the reader as "you", in the present tense, and use Oxford spelling: "-ize" endings, otherwise British ("behaviour", "colour").
- Links stay relative, because the pages are read from `node_modules` as well as on GitHub.

## Submit a change

1. Fork the repository, or branch if you have write access. Name the branch `type/short-description`, such as `feat/format-duration` or `fix/slug-unicode`.
2. Write commit messages as Conventional Commits: `type(scope): subject`. Use `feat`, `fix`, `docs`, `refactor`, `test`, `build`, `ci` or `chore`.
3. Run `pnpm verify`.
4. Add a changeset for any change a consumer will notice, with `pnpm changeset`. The [changesets section](#write-a-changeset) says how.
5. Open a pull request against `main` that says what changed and why.

CI runs three checks on a pull request:

- `verify`: the same steps as `pnpm verify`. The `main` ruleset requires it to pass on a branch that's up to date with `main`. When `main` moves, update your branch and let `verify` run again.
- `test-oldest-node`: the tests on Node 24, the oldest version the package supports.
- `changeset`: fails when the pull request changes published source in `src/` without a changeset. Tests and test helpers don't count. To fix it, run `pnpm changeset` on the branch and commit the file; for a change consumers won't notice, run `pnpm changeset --empty`.

### Write a changeset

- Pick the bump: patch for a fix, minor for a new function or option, major for a breaking change. While the package is below 1.0, a breaking change is a minor bump, and the changeset says it breaks.
- Write from the user's side: what they can now do, or what behaves differently.
- Say what the user must change for a behaviour change, a rename or a removal, as before → after.
- A change consumers won't notice, such as a refactor or a test, needs no changeset.

## After your pull request merges

Your changeset waits for the next release. Merging pull requests with changesets makes the Release workflow open a "chore(release): version packages" pull request, which collects every pending change. The workflow runs `verify` on that pull request too, and when a maintainer merges it, publishes to npm. None of it needs credentials or npm access from you.

Pull requests are merged with a merge commit. A pull request that should land as one tidy commit can be squashed instead; rebase merging isn't used.
