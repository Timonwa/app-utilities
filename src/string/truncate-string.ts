import { iterateStringGraphemes } from "./_shared.js";

export interface TruncateStringOptions {
  /** Counts toward `maxLength`. Defaults to "…"; `null` is the default, "" adds none. */
  ellipsis?: string | null;
}

function sliceWholeGraphemes(text: string, maxLength: number): string {
  let end = 0;
  for (const grapheme of iterateStringGraphemes(text)) {
    if (end + grapheme.length > maxLength) break;
    end += grapheme.length;
  }
  return text.slice(0, end);
}

/**
 * Shortens a string to at most `maxLength` characters, ellipsis included, never splitting an emoji or accented letter.
 *
 * Length is `String.length` (UTF-16 units), so the result fits a field limit; the cut falls
 * before any character that would cross it. A negative, `NaN` or infinite `maxLength`
 * truncates nothing. `ellipsis` defaults to "…" (`null` reads as the default; `""` adds none).
 *
 * @example truncateString("This is a long string", 10) // "This is a…"
 * @example truncateString("This is a long string", 12, { ellipsis: "..." }) // "This is a..."
 */
export function truncateString(
  value: string | null | undefined,
  maxLength: number,
  options: TruncateStringOptions | null = {},
): string {
  const text = String(value ?? "");
  const ellipsis = options?.ellipsis ?? "…";
  if (!Number.isFinite(maxLength) || maxLength < 0 || text.length <= maxLength) {
    return text;
  }
  const budget = Math.floor(maxLength);
  if (budget <= ellipsis.length) return sliceWholeGraphemes(text, budget);
  return sliceWholeGraphemes(text, budget - ellipsis.length).trimEnd() + ellipsis;
}
