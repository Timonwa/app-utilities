const BYTES_IN_KB = 1024;

export const UNIT_MULTIPLIERS = {
  B: 1,
  KB: BYTES_IN_KB,
  MB: BYTES_IN_KB ** 2,
  GB: BYTES_IN_KB ** 3,
  TB: BYTES_IN_KB ** 4,
  PB: BYTES_IN_KB ** 5,
} as const;

export { BYTES_IN_KB };

export const BYTE_UNITS = [
  "B",
  "KB",
  "MB",
  "GB",
  "TB",
  "PB",
] as const satisfies readonly (keyof typeof UNIT_MULTIPLIERS)[];

export function isByteUnit(unit: string): unit is keyof typeof UNIT_MULTIPLIERS {
  return Object.hasOwn(UNIT_MULTIPLIERS, unit);
}
