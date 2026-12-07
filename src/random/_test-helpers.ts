import { vi } from "vitest";

/** Feeds `getRandomValues` the given bytes in order, then `0, 1, 2, …`; records each buffer's size. */
export function mockRandomBytes(bytes: readonly number[] = []) {
  const requestedSizes: number[] = [];
  let position = 0;
  const spy = vi.spyOn(crypto, "getRandomValues").mockImplementation((array) => {
    if (array instanceof Uint8Array) {
      requestedSizes.push(array.byteLength);
      for (let index = 0; index < array.length; index += 1) {
        array[index] = bytes[position] ?? (position - bytes.length) % 256;
        position += 1;
      }
    }
    return array;
  });
  return { spy, requestedSizes };
}
