// playwright.config.ts
import { defineConfig } from "@playwright/test";
import config from "./src/regionConfig";

declare const process: {
  env: Record<string, string | undefined>;
};

export default defineConfig({
  testDir: "./tests",
  outputDir: "test-results",
  use: {
    baseURL: config.webBaseUrl,   // region-specific web URL
    headless: true,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  reporter: process.env.CI
    ? [
        ["github"],
        ["html", { outputFolder: "playwright-report", open: "never" }],
      ]
    : [["html", { outputFolder: "playwright-report", open: "never" }]],
});
