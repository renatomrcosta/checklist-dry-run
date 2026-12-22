import { expect, test } from "@playwright/test"
import { resetList } from "./helpers.js"

test.beforeEach(async ({ request }) => {
  await resetList(request)
})

test('AC-1 shows "Nothing to do yet" when the list is empty', async ({ page }) => {
  await page.goto("/")
  await expect(page.getByText("Nothing to do yet")).toBeVisible()
  await expect(page.locator("li")).toHaveCount(0)
})
