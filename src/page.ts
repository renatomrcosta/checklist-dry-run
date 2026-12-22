import { html } from "hono/html"
import type { Item } from "./store.js"

export function renderPage(items: Item[], error?: string): string {
  return String(html`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Checklist</title>
<style>
body { font-family: system-ui, sans-serif; max-width: 32rem; margin: 2rem auto; padding: 0 1rem; }
ul { list-style: none; padding: 0; }
li { padding: 0.25rem 0; }
li form { display: inline; }
li[data-done="true"] .text { text-decoration: line-through; color: #666; }
[role="alert"] { color: #b00020; }
</style>
</head>
<body>
<h1>Checklist</h1>
<form method="post" action="/items"><input name="text" aria-label="New item" autofocus autocomplete="off"><button type="submit">Add</button></form>
${error ? html`<p role="alert">${error}</p>` : ""}
${
  items.length === 0
    ? html`<p>Nothing to do yet</p>`
    : html`<ul>${items.map((item) => renderItem(item))}</ul>`
}
</body>
</html>`)
}

function renderItem(item: Item) {
  const label = item.done ? `Mark "${item.text}" not done` : `Mark "${item.text}" done`
  return html`<li data-done="${item.done ? "true" : "false"}"><form method="post" action="/items/${item.id}/toggle"><button type="submit" aria-label="${label}">${item.done ? "☑" : "☐"}</button></form> <span class="text">${item.done ? html`<s>${item.text}</s>` : item.text}</span> <form method="post" action="/items/${item.id}/delete"><button type="submit" aria-label='Delete "${item.text}"'>Delete</button></form></li>`
}
