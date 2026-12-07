import {
  countDecimalPlaces,
  roundHalfAwayFromZero,
  shiftDecimalPoint,
} from "./_shared.js";

/**
 * Rounds a number to the nearest multiple of a step, half away from zero, and returns it
 * at the step's decimal places, so `(0.3, 0.1)` is `0.3`, not `0.30000000000000004`. A
 * zero or non-finite step has no multiples, so it gives `NaN`, as does a non-number value;
 * the step's sign is ignored.
 *
 * @example roundNumberToNearest(0.7, 0.25) // 0.75
 */
export function roundNumberToNearest(
  value: number | null | undefined,
  step: number | null | undefined,
): number {
  if (typeof value !== "number" || typeof step !== "number") return Number.NaN;
  if (!Number.isFinite(step) || step === 0) return Number.NaN;
  const places = countDecimalPlaces(step);
  // Both sides scaled to whole steps, so 1.15 / 0.1 is exactly 11.5, not 11.499999999999998.
  const scaledStep = shiftDecimalPoint(Math.abs(step), places);
  const multiple = roundHalfAwayFromZero(
    shiftDecimalPoint(value, places) / scaledStep,
    0,
  );
  return shiftDecimalPoint(multiple * scaledStep, -places);
}
