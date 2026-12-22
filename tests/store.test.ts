import { expect, test } from "vitest"
import { openStore } from "../src/store.js"

test("list returns no items for a new store", () => {
  const store = openStore(":memory:")
  expect(store.list()).toEqual([])
  store.close()
})

test("AC-3 add rejects an empty item", () => {
  const store = openStore(":memory:")
  expect(store.add("")).toEqual({ ok: false, error: "Item can't be empty" })
  expect(store.list()).toEqual([])
  store.close()
})

test("AC-3 add rejects a whitespace-only item", () => {
  const store = openStore(":memory:")
  expect(store.add("  \t  ")).toEqual({ ok: false, error: "Item can't be empty" })
  expect(store.list()).toEqual([])
  store.close()
})

test("AC-3 add trims spaces at both ends", () => {
  const store = openStore(":memory:")
  expect(store.add("  milk  ").ok).toBe(true)
  expect(store.list().map((item) => item.text)).toEqual(["milk"])
  store.close()
})

test("AC-4 add accepts 200 characters after trimming", () => {
  const store = openStore(":memory:")
  expect(store.add(" " + "a".repeat(200) + " ").ok).toBe(true)
  expect(store.list().map((item) => item.text.length)).toEqual([200])
  store.close()
})

test("AC-4 add rejects 201 characters", () => {
  const store = openStore(":memory:")
  expect(store.add("a".repeat(201))).toEqual({ ok: false, error: "Item is too long (max 200)" })
  expect(store.list()).toEqual([])
  store.close()
})

test("add keeps insertion order", () => {
  const store = openStore(":memory:")
  store.add("a")
  store.add("b")
  store.add("c")
  expect(store.list().map((item) => item.text)).toEqual(["a", "b", "c"])
  store.close()
})

test("toggle flips done and back", () => {
  const store = openStore(":memory:")
  const result = store.add("a")
  if (!result.ok) throw new Error("add failed")
  const id = result.item.id
  store.toggle(id)
  expect(store.list().map((item) => item.done)).toEqual([true])
  store.toggle(id)
  expect(store.list().map((item) => item.done)).toEqual([false])
  store.close()
})

test("remove deletes only that item", () => {
  const store = openStore(":memory:")
  store.add("a")
  const b = store.add("b")
  store.add("c")
  if (!b.ok) throw new Error("add failed")
  store.remove(b.item.id)
  expect(store.list().map((item) => item.text)).toEqual(["a", "c"])
  store.close()
})
