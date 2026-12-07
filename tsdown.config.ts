import { defineConfig } from "tsdown";

export default defineConfig({
  // Two entries, matching the two exports: the root is universal, /browser touches
  // browser APIs. Keeping them separate is what stops `localStorage` being pulled
  // into a server render or a React Native bundle.
  entry: ["src/index.ts", "src/browser/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  // One runtime dependency (date-fns), kept that way on purpose: every dependency a
  // utilities package adds is one every consumer inherits. tsdown leaves `dependencies`
  // external, so consumers who already have date-fns don't get a second copy.
  clean: true,
  treeshake: true,
  sourcemap: true,
  target: "es2022",
});
