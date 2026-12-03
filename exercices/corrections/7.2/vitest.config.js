import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    dedupe: ["mongoose"],
  },
  test: {
    globals: false,
    hookTimeout: 25000,
    testTimeout: 15000,
    server: {
      deps: {
        inline: ["mongoose"],
      },
    },
    coverage: {
      reporter: ["html"],
      reportsDirectory: "./tests/coverage",
    },
    exclude: ["node_modules"],
  },
});