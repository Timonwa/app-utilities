import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    // Random order exposes tests that pass only because an earlier one left state behind.
    sequence: { shuffle: true },
    coverage: { include: ["src/**/*.ts"], exclude: ["src/**/index.ts"] },
    // Every test runs on a UTC clock and on one west of UTC with DST, so a helper
    // that reads date-only strings as UTC or ignores DST fails in one of them.
    projects: [
      { extends: true, test: { name: "utc", env: { TZ: "UTC" } } },
      { extends: true, test: { name: "new-york", env: { TZ: "America/New_York" } } },
    ],
  },
});
