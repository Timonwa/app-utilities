import { expect, vi } from "vitest";

/** Stubs `Intl` with every member but `members`, as on React Native's Hermes. A spread
 *  (`{ ...Intl }`) copies nothing, because Intl's members are non-enumerable. */
export function stubIntlWithout(...members: string[]): void {
  const partial: object = Object.create(
    Object.getPrototypeOf(Intl),
    Object.getOwnPropertyDescriptors(Intl),
  );
  for (const member of members) Reflect.deleteProperty(partial, member);
  vi.stubGlobal("Intl", partial);
  // Proves the stub removed only the named members, so the test exercises that one gap.
  for (const member of members) expect(Reflect.get(Intl, member)).toBeUndefined();
  const kept = members.includes("NumberFormat") ? "Collator" : "NumberFormat";
  expect(typeof Reflect.get(Intl, kept)).toBe("function");
}
