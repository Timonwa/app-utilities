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

/** Megabytes (1024 × 1024 bytes) to one decimal place, without a trailing `.0`. */
export const formatMegabytes = (bytes: number): string =>
  String(Number((bytes / (1024 * 1024)).toFixed(1)));

// Created on first use, not at import, so the module stays free of top-level work.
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
