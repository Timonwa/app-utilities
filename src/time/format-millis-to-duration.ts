import {
  type DurationStyle,
  formatDurationFields,
  readWholeDuration,
} from "./_shared.js";

export interface FormatMillisToDurationOptions {
  /** Defaults to "en"; an invalid one falls back to the runtime's. */
  locale?: string;
  /** Defaults to "long"; "short" and "narrow" abbreviate the units ("1 hr", "1h"). */
  style?: DurationStyle;
}

/**
 * A duration in milliseconds as words through `Intl.DurationFormat`, naming each non-zero
 * unit from days to seconds — "1 day, 1 hour, 1 minute, 1 second" with the defaults,
 * `locale: "en"` and `style: "long"` (`"short"` and `"narrow"` abbreviate); an invalid
 * locale falls back to the runtime's. English where the runtime lacks Intl.DurationFormat
 * (React Native's Hermes). Partial seconds are floored, so under a second is "0 seconds"; a
 * negative one leads with "-" ("-1 minute, 1 second"). `""` for `null`, `NaN`, ±Infinity.
 *
 * @example formatMillisToDuration(90061000) // "1 day, 1 hour, 1 minute, 1 second"
 */
export function formatMillisToDuration(
  ms: number | null | undefined,
  options?: FormatMillisToDurationOptions | null,
): string {
  const duration = readWholeDuration(ms, 1000);
  if (!duration) return "";
  const { sign, whole: totalSeconds } = duration;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  return formatDurationFields(
    {
      days: Math.floor(totalHours / 24),
      hours: totalHours % 24,
      minutes: totalMinutes % 60,
      seconds: totalSeconds % 60,
    },
    sign,
    "seconds",
    options?.locale ?? "en",
    options?.style ?? "long",
  );
}
