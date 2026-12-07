export interface CreateDateFromComponentsOptions {
  year: number;
  month: number;
  day: number;
}

/**
 * Creates a local-midnight Date from a year, a 1-indexed month and a day; out-of-range
 * days roll over as they do in `Date` (day 0 is the previous month's last). Years 0–99
 * stay as given, unlike `new Date(99, 0)`, which means 1999. Invalid Date when a
 * component isn't a finite number.
 *
 * @example createDateFromComponents({ year: 2024, month: 1, day: 15 }).toDateString() // "Mon Jan 15 2024"
 */
export function createDateFromComponents(
  components: CreateDateFromComponentsOptions,
): Date {
  const date = new Date(2000, 0, 1);
  date.setFullYear(
    components?.year ?? Number.NaN,
    (components?.month ?? Number.NaN) - 1,
    components?.day ?? Number.NaN,
  );
  return date;
}
