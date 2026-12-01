import { defineConfig } from "@playwright/test";
const url = "http://127.0.0.1:3198";
export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: url, channel: process.env.PLAYWRIGHT_CHANNEL },
  webServer: {
    command:
      "npm run build && npm run start -- --hostname 127.0.0.1 --port 3198",
    url,
    reuseExistingServer: false,
  },
});
