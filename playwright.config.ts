// playwright.config.ts
import { defineConfig } from "@playwright/test";
import config from "./src/regionConfig";

export default defineConfig({
  testDir: "./tests",
  outputDir: "test-results",
  projects: [
    { name: "api", testDir: "./tests/api" },
    { name: "ui", testDir: "./tests/ui" },
    { name: "e2e", testDir: "./tests/e2e" },
  ],
  use: {
    baseURL: config.webBaseUrl,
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
