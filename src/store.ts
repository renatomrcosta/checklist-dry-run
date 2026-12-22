import Database from "better-sqlite3"

export type Item = { id: number; text: string; done: boolean }

export const EMPTY_ERROR = "Item can't be empty"
export const TOO_LONG_ERROR = "Item is too long (max 200)"

export type AddResult = { ok: true; item: Item } | { ok: false; error: string }

export interface Store {
  list(): Item[]
  add(raw: string): AddResult
  toggle(id: number): void
  remove(id: number): void
  reset(): void
  close(): void
}

export function openStore(path: string): Store {
  const db = new Database(path)
  db.exec(
    "CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0)",
  )
  return {
    list() {
      const rows = db.prepare("SELECT id, text, done FROM items ORDER BY id ASC").all() as {
        id: number
        text: string
        done: number
      }[]
      return rows.map((row) => ({ id: row.id, text: row.text, done: row.done === 1 }))
    },
    add(raw) {
      const text = raw.trim()
      if (text === "") return { ok: false, error: EMPTY_ERROR }
      if (text.length > 200) return { ok: false, error: TOO_LONG_ERROR }
      const result = db.prepare("INSERT INTO items (text, done) VALUES (?, 0)").run(text)
      return { ok: true, item: { id: Number(result.lastInsertRowid), text, done: false } }
    },
    toggle(id) {
      db.prepare("UPDATE items SET done = 1 - done WHERE id = ?").run(id)
    },
    remove(id) {
      db.prepare("DELETE FROM items WHERE id = ?").run(id)
    },
    reset() {
      db.exec("DELETE FROM items")
    },
    close() {
      db.close()
    },
  }
}
