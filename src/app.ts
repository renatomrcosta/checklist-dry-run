import { Hono } from "hono"
import { renderPage } from "./page.js"
import type { Store } from "./store.js"

export function createApp(store: Store, options: { allowTestReset: boolean }): Hono {
  const app = new Hono()

  app.get("/", (c) => c.html(renderPage(store.list())))

  if (options.allowTestReset) {
    app.post("/test/reset", (c) => {
      store.reset()
      return c.body(null, 204)
    })
  }

  return app
}
