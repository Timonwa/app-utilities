export const MILLIS = 1_705_276_800_000; // 2024-01-15T00:00:00.000Z
export const SECONDS = MILLIS / 1000;

export function makeTimestampLike(seconds: number, nanoseconds = 0) {
  return {
    seconds,
    nanoseconds,
    toDate: () => new Date(seconds * 1000 + Math.floor(nanoseconds / 1_000_000)),
    toMillis: () => seconds * 1000 + Math.floor(nanoseconds / 1_000_000),
  };
}

// Inputs that used to parse to an Invalid Date; every helper must treat them as unparseable.
export const INVALID_TIMESTAMP_INPUTS: readonly unknown[] = [
  { seconds: Number.NaN, nanoseconds: 0 },
  { seconds: Number.POSITIVE_INFINITY },
  { _seconds: Number.NEGATIVE_INFINITY },
  { seconds: 1e20 },
  { seconds: SECONDS, nanoseconds: -1 },
  { seconds: SECONDS, nanoseconds: 1e9 },
  { _seconds: SECONDS, _nanoseconds: Number.NaN },
  1e20,
  -1e20,
  Number.POSITIVE_INFINITY,
  new Date(Number.NaN),
];

// 2024-01-15T20:00:00Z: the 15th in UTC and New York, already the 16th (05:00) in Tokyo.
export const EVENING_UTC_SECONDS = SECONDS + 20 * 3600;
