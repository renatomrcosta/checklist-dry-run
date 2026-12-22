import { defineConfig } from "@playwright/test"

export default defineConfig({
  testDir: "acceptance",
  workers: 1,
  fullyParallel: false,
  use: { baseURL: process.env.ACCEPTANCE_URL },
  projects: [{ name: "chromium", use: { browserName: "chromium" } }],
})
