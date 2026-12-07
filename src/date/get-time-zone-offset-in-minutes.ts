import { getZonedOffsetMillis } from "./_shared.js";

/**
 * How far an IANA time zone's wall clock is ahead of UTC at an instant, in minutes: `60`
 * for Africa/Lagos, `-300` for America/New_York in winter and `-240` in summer. Read from
 * the runtime's Intl time-zone data, so DST and historical rule changes are included.
 * `null` for an invalid date, `null` or an unknown zone. Offsets before ~1900 can be fractional,
 * because zones then ran on local mean time.
 *
 * @example getTimeZoneOffsetInMinutes(new Date("2026-01-15T12:00:00Z"), "America/New_York") // -300
 */
export function getTimeZoneOffsetInMinutes(
  date: Date | null | undefined,
  timeZone: string,
): number | null {
  const offset = getZonedOffsetMillis(date ?? new Date(Number.NaN), timeZone);
  return offset === null ? null : offset / 60_000;
}
