import { execSync } from "node:child_process"
import { expect, test } from "@playwright/test"
import { resetList } from "./helpers.js"

test.setTimeout(180_000)

test.beforeEach(async ({ request }) => {
  await resetList(request)
})

test("AC-8 items and ticks survive a reload and a container restart", async ({ page }) => {
  const project = process.env.ACCEPTANCE_PROJECT
  if (!project) throw new Error("ACCEPTANCE_PROJECT is not set")

  await page.goto("/")
  const input = page.getByLabel("New item")
  for (const text of ["bread", "eggs"]) {
    await input.fill(text)
    await input.press("Enter")
  }
  await page.getByRole("button", { name: 'Mark "eggs" done' }).click()

  async function expectList() {
    await expect(page.locator("li .text")).toHaveText(["bread", "eggs"])
    await expect(page.locator("li").nth(0)).toHaveAttribute("data-done", "false")
    await expect(page.locator("li").nth(1)).toHaveAttribute("data-done", "true")
  }

  await expectList()
  await page.reload()
  await expectList()

  execSync(`docker compose -p ${project} down`, { stdio: "inherit" })
  execSync(`docker compose -p ${project} up -d --wait`, { stdio: "inherit" })

  await page.goto("/")
  await expectList()
})
