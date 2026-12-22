import { expect, type APIRequestContext } from "@playwright/test"

export async function resetList(request: APIRequestContext) {
  const response = await request.post("/test/reset")
  expect(response.status()).toBe(204)
}
