import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3417";

export default defineConfig({
  testDir: "./tests",
  timeout: 45_000,
  workers: 2,
  reporter: "list",
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL || "chrome",
    reducedMotion: "reduce",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "phone", use: { viewport: { width: 390, height: 844 } } },
    { name: "tablet", use: { viewport: { width: 1024, height: 768 } } },
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: "node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3417",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
