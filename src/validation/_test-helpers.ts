// A real File whose reported size is overridden, so a 900 MB case allocates nothing.
export const file = (type: string, size = 1000): File =>
  Object.defineProperty(new File([], "f", { type }), "size", { value: size });
