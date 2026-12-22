import { expect, test } from "@playwright/test"
import { resetList } from "./helpers.js"

test.use({ javaScriptEnabled: false })

test.beforeEach(async ({ request }) => {
  await resetList(request)
})

test("AC-9 add, tick and delete work without JavaScript", async ({ page }) => {
  await page.goto("/")
  const input = page.getByLabel("New item")
  for (const text of ["x", "y"]) {
    await input.fill(text)
    await input.press("Enter")
  }
  await expect(page.locator("li .text")).toHaveText(["x", "y"])
  await expect(input).toHaveValue("")

  await page.getByRole("button", { name: 'Mark "x" done' }).click()
  await expect(page.locator("li").nth(0)).toHaveAttribute("data-done", "true")
  await expect(page.locator("li").nth(0).locator("s")).toHaveCount(1)
  await expect(page.locator("li .text")).toHaveText(["x", "y"])

  await page.getByRole("button", { name: 'Mark "x" not done' }).click()
  await expect(page.locator("li").nth(0)).toHaveAttribute("data-done", "false")
  await expect(page.locator("li").nth(0).locator("s")).toHaveCount(0)

  await page.getByRole("button", { name: 'Delete "y"' }).click()
  await expect(page.locator("li .text")).toHaveText(["x"])
})
