import path from "path";
import { defineConfig } from "vitest/config";

import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@web": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    globals: false,
    setupFiles: ["./vitest.setup.ts"],
    // e2e/*.spec.ts belongs to Playwright
    include: ["src/**/*.test.{ts,tsx}"],
    env: { VITE_API_BASE_URL: "/api" },
    // Node's experimental Web Storage global would shadow jsdom's localStorage
    execArgv: ["--no-experimental-webstorage"],
  },
});
