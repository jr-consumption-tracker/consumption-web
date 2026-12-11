import { defineConfig, devices } from "@playwright/test";

const PORT = 3003;
const BASE_URL = `http://localhost:${PORT}`;
const isCI = !!process.env.CI;

export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/*.spec.ts",
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: isCI
    ? [["github"], ["html", { open: "never" }]]
    : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: BASE_URL,
    locale: "cs-CZ",
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    // Plain-HTTP Vite in mode "e2e" (no certs). The API is always mocked in the tests,
    // so the proxy target only has to be a syntactically valid, unreachable URL.
    command: `pnpm exec vite --mode e2e --port ${PORT} --strictPort`,
    url: BASE_URL,
    reuseExistingServer: !isCI,
    env: { VITE_API_BASE_URL: "http://127.0.0.1:9" },
    timeout: 120_000,
  },
});
