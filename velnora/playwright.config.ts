import { defineConfig } from "@playwright/test";

/**
 * Testet den Produktions-Build (vorher `npm run build`).
 * Zwei Instanzen: 3101 wie ausgeliefert (ohne Zugangsdaten), 3102 mit lokalen Attrappen für E-Mail und KI.
 */
const server = (port: number, env: Record<string, string> = {}) => ({
  command: "node .next/standalone/server.js",
  url: `http://127.0.0.1:${port}/api/health`,
  env: { PORT: String(port), HOSTNAME: "127.0.0.1", SITE_URL: `http://localhost:${port}`, SITE_INDEXABLE: "true", ...env },
});
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 3,
  reporter: "list",
  timeout: 45_000,
  use: { baseURL: "http://localhost:3101" },
  webServer: [
    { command: "node tests/e2e/mocks.mjs", url: "http://127.0.0.1:3103/health" },
    server(3101),
    server(3102, { SMTP_HOST: "127.0.0.1", SMTP_PORT: "3104", MAIL_FROM: "web@example.org", MAIL_TO: "team@example.org", ANTHROPIC_API_KEY: "test", ANTHROPIC_BASE_URL: "http://127.0.0.1:3103" }),
  ],
});
