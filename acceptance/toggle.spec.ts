import { expect, test } from "@playwright/test"
import { resetList } from "./helpers.js"

test.beforeEach(async ({ request }) => {
  await resetList(request)
})

test("AC-5 ticking strikes an item through in place and unticking restores it", async ({ page }) => {
  await page.goto("/")
  const input = page.getByLabel("New item")
  for (const text of ["a", "b", "c"]) {
    await input.fill(text)
    await input.press("Enter")
  }
  await expect(page.locator("li .text")).toHaveText(["a", "b", "c"])

  await page.getByRole("button", { name: 'Mark "b" done' }).click()
  await expect(page.locator("li .text")).toHaveText(["a", "b", "c"])
  await expect(page.locator("li").nth(1).locator("s")).toHaveText("b")
  await expect(page.locator("li").nth(0).locator("s")).toHaveCount(0)
  await expect(page.locator("li").nth(2).locator("s")).toHaveCount(0)

  await page.getByRole("button", { name: 'Mark "b" not done' }).click()
  await expect(page.locator("li").nth(1).locator("s")).toHaveCount(0)
  await expect(page.locator("li .text")).toHaveText(["a", "b", "c"])
})
