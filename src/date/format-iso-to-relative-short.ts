import { readIsoString } from "./_shared.js";
import { formatDateToRelativeShort } from "./format-date-to-relative-short.js";

/**
 * An ISO string as compact relative time — "5m ago", "in 3d", or "now" within half a
 * second. English only, like `formatDateToRelativeShort`; a bare YYYY-MM-DD counts from
 * local midnight. `""` for a string that isn't ISO or `null`.
 *
 * @example formatIsoToRelativeShort(new Date(Date.now() - 300_000).toISOString()) // "5m ago"
 */
export function formatIsoToRelativeShort(isoString: string | null | undefined): string {
  return formatDateToRelativeShort(readIsoString(isoString));
}
