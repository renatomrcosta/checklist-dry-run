import { expect, test } from "@playwright/test"
import { resetList } from "./helpers.js"

test.beforeEach(async ({ request }) => {
  await resetList(request)
})

test("AC-2 Enter adds an item at the bottom and clears the input", async ({ page }) => {
  await page.goto("/")
  const input = page.getByLabel("New item")
  await input.fill("first")
  await input.press("Enter")
  await input.fill("second")
  await input.press("Enter")
  await expect(page.locator("li .text")).toHaveText(["first", "second"])
  await expect(input).toHaveValue("")
})

test("AC-3 an empty item shows the message and saves nothing", async ({ page }) => {
  await page.goto("/")
  const input = page.getByLabel("New item")
  await input.fill("   ")
  await input.press("Enter")
  await expect(page.getByRole("alert")).toHaveText("Item can't be empty")
  await expect(page.locator("li")).toHaveCount(0)
})

test("AC-4 a 201-character item shows the message and saves nothing", async ({ page }) => {
  await page.goto("/")
  const input = page.getByLabel("New item")
  await input.fill("a".repeat(201))
  await input.press("Enter")
  await expect(page.getByRole("alert")).toHaveText("Item is too long (max 200)")
  await expect(page.locator("li")).toHaveCount(0)
})
