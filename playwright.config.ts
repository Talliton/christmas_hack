import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4321";

export default defineConfig({
  testDir: "./tests/e2e",
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL, trace: "on" },
  webServer: {
    command: "pnpm preview --host 127.0.0.1 --port 4321",
    url: baseURL,
    reuseExistingServer: false,
  },
});
