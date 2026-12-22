import Database from "better-sqlite3"

export type Item = { id: number; text: string; done: boolean }

export interface Store {
  list(): Item[]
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
    reset() {
      db.exec("DELETE FROM items")
    },
    close() {
      db.close()
    },
  }
}
