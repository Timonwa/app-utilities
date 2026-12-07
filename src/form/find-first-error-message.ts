// Children are entered only when plain objects or arrays, so a DOM node or React fiber never is.
function isErrorTreeNode(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null) return false;
  if (Array.isArray(value)) return true;
  const prototype: unknown = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function findMessageInNode(node: object, visited: WeakSet<object>): string | undefined {
  if (visited.has(node)) return undefined;
  visited.add(node);

  if ("message" in node && typeof node.message === "string" && node.message.length > 0) {
    return node.message;
  }

  for (const [key, value] of Object.entries(node)) {
    // An RHF error leaf (it has `type`) holds its element in `ref`; a field named ref is walked.
    if (key === "ref" && "type" in node) continue;
    if (!isErrorTreeNode(value)) continue;
    const found = findMessageInNode(value, visited);
    if (found) return found;
  }
  return undefined;
}

/**
 * Walks a nested form-errors tree and returns the first non-empty leaf `message` string.
 * react-hook-form nests errors for object schemas (`venue.name`, `socialLinks.x`), so the
 * naive `Object.values(errors)[0]?.message` misses anything one level deep. Below the root
 * it enters only arrays and plain objects, skips each error's `ref` element and survives
 * cycles, so it works on any `{ message: string }`-leafed tree, not just RHF's.
 *
 * @example findFirstErrorMessage({ venue: { name: { message: "Venue name is required" } } }) // "Venue name is required"
 */
export function findFirstErrorMessage(tree: unknown): string | undefined {
  if (typeof tree !== "object" || tree === null) return undefined;
  return findMessageInNode(tree, new WeakSet());
}
