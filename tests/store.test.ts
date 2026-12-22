import { expect, test } from "vitest"
import { openStore } from "../src/store.js"

test("list returns no items for a new store", () => {
  const store = openStore(":memory:")
  expect(store.list()).toEqual([])
  store.close()
})
