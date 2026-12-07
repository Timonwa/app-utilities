import {
  type DurationStyle,
  formatDurationFields,
  readWholeDuration,
} from "./_shared.js";

export interface FormatMillisToShortDurationOptions {
  /** Defaults to "en"; an invalid one falls back to the runtime's. */
  locale?: string;
  /** Defaults to "narrow" ("2h 30m"); "long" gives "2 hours, 30 minutes". */
  style?: DurationStyle;
}

/**
 * A duration in milliseconds as hours and minutes through `Intl.DurationFormat` — "2h 30m"
 * with the defaults, `locale: "en"` and `style: "narrow"`; `style: "long"` gives "2 hours,
 * 30 minutes" for an `aria-label`. An invalid locale falls back to the runtime's; English
 * where the runtime lacks Intl.DurationFormat (React Native's Hermes). Days roll into
 * hours and partial minutes are floored, so under a minute is "0m"; a negative one leads
 * with "-" ("-2h 30m"). `""` for `null`, `NaN` and ±Infinity.
 *
 * @example formatMillisToShortDuration(9000000) // "2h 30m"
 */
export function formatMillisToShortDuration(
  ms: number | null | undefined,
  options?: FormatMillisToShortDurationOptions | null,
): string {
  const duration = readWholeDuration(ms, 60_000);
  if (!duration) return "";
  const { sign, whole: totalMinutes } = duration;
  // No days field, so 50 hours stays "50h", not "2d 2h".
  return formatDurationFields(
    { hours: Math.floor(totalMinutes / 60), minutes: totalMinutes % 60 },
    sign,
    "minutes",
    options?.locale ?? "en",
    options?.style ?? "narrow",
  );
}
