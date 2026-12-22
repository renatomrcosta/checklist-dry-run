import { Hono } from "hono"
import { renderPage } from "./page.js"
import type { Store } from "./store.js"

export function createApp(store: Store, options: { allowTestReset: boolean }): Hono {
  const app = new Hono()

  app.get("/", (c) => c.html(renderPage(store.list())))

  app.post("/items", async (c) => {
    const body = await c.req.parseBody()
    const text = typeof body.text === "string" ? body.text : ""
    const result = store.add(text)
    if (result.ok) return c.redirect("/", 303)
    return c.html(renderPage(store.list(), result.error), 400)
  })

  app.post("/items/:id/toggle", (c) => {
    const id = Number(c.req.param("id"))
    if (Number.isInteger(id)) store.toggle(id)
    return c.redirect("/", 303)
  })

  app.post("/items/:id/delete", (c) => {
    const id = Number(c.req.param("id"))
    if (Number.isInteger(id)) store.remove(id)
    return c.redirect("/", 303)
  })

  if (options.allowTestReset) {
    app.post("/test/reset", (c) => {
      store.reset()
      return c.body(null, 204)
    })
  }

  return app
}
