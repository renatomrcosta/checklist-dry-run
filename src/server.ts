import { serve } from "@hono/node-server"
import { createApp } from "./app.js"
import { openStore } from "./store.js"

const store = openStore(process.env.DB_PATH ?? "/data/checklist.db")
const app = createApp(store, { allowTestReset: process.env.ALLOW_TEST_RESET === "1" })

serve({ fetch: app.fetch, port: Number(process.env.PORT ?? 8080), hostname: "0.0.0.0" })
