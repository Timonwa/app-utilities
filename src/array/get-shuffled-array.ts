import { toArrayCopy } from "./_shared.js";

/**
 * Returns a shuffled copy (Fisher–Yates), leaving the input alone.
 *
 * Uses `Math.random()`, so it is fine for presentation and NOT fine for anything
 * security-relevant — a shuffled deck in a real game, a random token, a draw.
 *
 * @example getShuffledArray([1, 2, 3, 4]) // e.g. [3, 1, 4, 2]
 */
export function getShuffledArray<T>(array: readonly T[] | null | undefined): T[] {
  const shuffled = toArrayCopy(array);

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    // Both indexes are in range, so neither read is undefined.
    [shuffled[i], shuffled[j]] = [shuffled[j] as T, shuffled[i] as T];
  }
  return shuffled;
}
