// A real File whose reported size is overridden, so a 900 MB case allocates nothing.
export const file = (type: string, size = 1000): File =>
  Object.defineProperty(new File([], "f", { type }), "size", { value: size });

// Caller text as the default messages insert it: between FSI (U+2068) and PDI (U+2069).
export const isolated = (text: string): string => `\u2068${text}\u2069`;
