import { formatBytes } from "../bytes/index.js";
import type { ValidationMessage } from "./validation-message.js";
import type { ValidationResult } from "./validation-result.js";

export const invalid = (message: string): ValidationResult => ({ valid: false, message });

// A fresh object each time, so a caller that mutates one result can't change the next.
export const valid = (): ValidationResult => ({ valid: true });

export function resolveValidationMessage<TDetails>(
  message: ValidationMessage<TDetails>,
  details: TDetails,
): string {
  return typeof message === "function" ? message(details) : String(message);
}

/** Wraps caller text in FSI … PDI so right-to-left text can't reorder the sentence around it. */
export const isolateText = (text: string): string => `\u2068${text}\u2069`;

/** The caller's field name, or `""` when it is missing, blank or not a string. */
export const readFieldName = (fieldName: unknown): string =>
  typeof fieldName === "string" && fieldName.trim() !== "" ? fieldName : "";

/** `"a"`, `"a or b"`, `"a, b or c"`. */
export function joinWithOr(items: readonly string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} or ${items.at(-1)}`;
}

// Created on first use, not at import, so the module stays free of top-level work.
let boundFormat: Intl.NumberFormat | null | undefined;

/** A bound as English copy shows it: `1000000` is `"1,000,000"`; `String()` without Intl. */
export function formatBound(value: number): string {
  if (boundFormat === undefined) {
    boundFormat =
      typeof Intl !== "undefined" && typeof Intl.NumberFormat === "function"
        ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 20 })
        : null;
  }
  return boundFormat ? boundFormat.format(value) : String(value);
}

// An English one/other choice: Hermes lacks Intl.PluralRules, and other languages go through `messages`.
export const formatCharacterCount = (count: number): string =>
  `${formatBound(count)} ${count === 1 ? "character" : "characters"}`;

/** A byte limit in the unit it fits (`"1000 B"`, `"39.1 KB"`, `"5 MB"`), without a trailing `.0`. */
export const formatSizeLimit = (bytes: number): string =>
  formatBytes(bytes, 1).replace(".0 ", " ");

let graphemeSegmenter: Intl.Segmenter | null | undefined;

function getGraphemeSegmenter(): Intl.Segmenter | null {
  if (graphemeSegmenter === undefined) {
    graphemeSegmenter =
      typeof Intl !== "undefined" && typeof Intl.Segmenter === "function"
        ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
        : null;
  }
  return graphemeSegmenter;
}

/** User-perceived characters (`"👍"` and `"🇳🇬"` are one each); code points without `Intl.Segmenter`. */
export function countGraphemes(text: string): number {
  const segmenter = getGraphemeSegmenter();
  let count = 0;
  for (const _segment of segmenter ? segmenter.segment(text) : text) count += 1;
  return count;
}
