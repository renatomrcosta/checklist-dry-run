import { expect, test } from "@playwright/test"
import { resetList } from "./helpers.js"

test.beforeEach(async ({ request }) => {
  await resetList(request)
})

test("AC-6 Delete removes the item at once and keeps the order", async ({ page }) => {
  page.on("dialog", () => {
    throw new Error("unexpected dialog")
  })
  await page.goto("/")
  const input = page.getByLabel("New item")
  for (const text of ["a", "b", "c"]) {
    await input.fill(text)
    await input.press("Enter")
  }
  await expect(page.locator("li .text")).toHaveText(["a", "b", "c"])

  await page.getByRole("button", { name: 'Delete "b"' }).click()
  await expect(page.locator("li .text")).toHaveText(["a", "c"])
})

test("AC-7 duplicate items are ticked and deleted independently", async ({ page }) => {
  await page.goto("/")
  const input = page.getByLabel("New item")
  for (const text of ["milk", "milk"]) {
    await input.fill(text)
    await input.press("Enter")
  }
  await expect(page.locator("li")).toHaveCount(2)

  await page.getByRole("button", { name: 'Mark "milk" done' }).nth(1).click()
  await expect(page.locator("li").nth(0)).toHaveAttribute("data-done", "false")
  await expect(page.locator("li").nth(1)).toHaveAttribute("data-done", "true")

  await page.getByRole("button", { name: 'Delete "milk"' }).first().click()
  await expect(page.locator("li")).toHaveCount(1)
  await expect(page.locator("li")).toHaveAttribute("data-done", "true")
})
