import { defineConfig } from "vitest/config";
import path from "node:path";

// Répétition gratuite d'un livre (npm run repetition) : jamais lancée par le build ni par « npm test ».
export default defineConfig({
  esbuild: { jsx: "automatic" },
  test: { environment: "node", include: ["tests/repetition/**/*.repetition.ts"], globals: true, testTimeout: 60 * 60_000, hookTimeout: 60_000 },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "server-only": path.resolve(__dirname, "./tests/stubs/empty.ts"),
    },
  },
});
