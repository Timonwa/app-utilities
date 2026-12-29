/**
 * Now, as whole seconds since the Unix epoch, rounded down: the form JWT claims and most
 * web APIs use.
 *
 * @example getCurrentUnixSeconds() // 1796639400
 */
export function getCurrentUnixSeconds(): number {
  return Math.floor(Date.now() / 1000);
}
