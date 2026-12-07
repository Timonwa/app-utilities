# @timonwa/app-utilities

Typed helper functions for apps: formatting, dates and time zones, strings, money, files and validation.

[![npm](https://img.shields.io/npm/v/@timonwa/app-utilities)](https://www.npmjs.com/package/@timonwa/app-utilities)
[![CI](https://github.com/Timonwa/app-utilities/actions/workflows/ci.yml/badge.svg)](https://github.com/Timonwa/app-utilities/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/npm/l/@timonwa/app-utilities)](LICENSE)

## Requirements

- Node 24 or later, where Node runs the package (servers, builds, tests).
- TypeScript or a bundler with modern module resolution (`bundler`, `node16` or `nodenext`). The pre-4.7 `node` mode can't read the `/browser` subpath.

The package ships ESM and CJS with type declarations and has no side effects, so bundlers drop what you don't import. Its one dependency, `date-fns`, handles calendar arithmetic and installs with it.

## Quickstart

Install the package:

```bash
npm install @timonwa/app-utilities
```

With pnpm, run `pnpm add @timonwa/app-utilities`; with Yarn, `yarn add @timonwa/app-utilities`.

Then import what you need. This formats a file size, a relative time and a shortened title:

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

## Helpers

The [API reference](docs/README.md) lists every function by module, with a line on what each one does. Each module has its own page with every function's signature, options, behaviour and examples. The pages are generated from the source and ship inside the npm package, so you or a coding agent can read them in `node_modules/@timonwa/app-utilities/docs/`.

## Entries

The package has two entries, so code that runs on a server never loads a browser API by accident:

| Import from                      | What it has                                                                                                                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@timonwa/app-utilities`         | Everything that runs anywhere: Node, browsers, edge runtimes and React Native. Nothing here touches `window`, `document`, `navigator` or `localStorage`.                              |
| `@timonwa/app-utilities/browser` | The clipboard, file download, image compression and web storage helpers. Each checks that its API exists, so a call during server rendering returns a safe value instead of throwing. |

## Conventions

Every function follows the same rules, so you can predict one you haven't used:

- **The name says what it returns.** `parse*` returns the value or `null` and never guesses; `format*` returns display text and gives `""` or your fallback instead of throwing; `convert*` is exact; `extract*` returns `undefined` when there's nothing to extract; `validate*` returns `{ valid, message }`.
- **`null` and `undefined` are accepted everywhere**, and inputs are never changed.
- **Locale and time zone are yours to set.** Formatters take a `locale`; anything that depends on the calendar takes a `timeZone`, so a server and a browser agree. Pass both when you render on a server.
- **React Native works.** Hermes lacks some Intl APIs, such as `Intl.PluralRules`, `Intl.RelativeTimeFormat` and `Intl.DurationFormat`. Where one is missing, the plural, relative-time, duration, ordinal, word-count and country-name helpers fall back to English rather than failing; install a polyfill to get other languages there.
- **Standards, not guesses:** Intl for formatting, ISO 4217 for currency minor units, ISO 8601 for dates, RFC 4180 for CSV and CLDR for country names.
- **Nothing product-specific is built in.** Allowed file types, thresholds, endpoints and messages are options with defaults you can replace.

## Support

Ask questions and report bugs in [GitHub issues](https://github.com/Timonwa/app-utilities/issues). Report a vulnerability privately, as described in the [security policy](https://github.com/Timonwa/app-utilities/security/policy).

## Contributing

Bug reports and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup and the rules for adding a function.

## License

[MIT](LICENSE)
