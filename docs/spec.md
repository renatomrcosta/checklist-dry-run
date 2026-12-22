# checklist-dry-run

A one-page personal checklist, built to run the spec → slice → build-loop workflow end to end once.

## Problem

I want a quick place to jot down things to do and tick them off, without an account or an app. It must keep my items when I reload the page or restart the container. It also has to be small enough that building it tests the workflow, not the product.

## What it does

1. As the user, I can add an item by typing it and pressing Enter, so that I can capture a task quickly.
2. As the user, I can tick an item to mark it done and untick it again, so that I can see what's left.
3. As the user, I can delete an item, so that the list holds only what matters.
4. As the user, I find my items as I left them after a reload or a restart, so that I can trust the list.

## Acceptance checks

- **AC-1** With no items, the page shows "Nothing to do yet" and no list entries. *(automated)*
- **AC-2** Typing an item and pressing Enter adds it at the bottom of the list, below the existing items, and clears the input. *(automated)*
- **AC-3** Submitting an empty or whitespace-only item shows "Item can't be empty" and saves nothing. Spaces at the start and end of any item are trimmed before it is checked or saved. *(automated)*
- **AC-4** An item of exactly 200 characters after trimming is saved; one of 201 shows "Item is too long (max 200)" and saves nothing. *(automated)*
- **AC-5** Ticking an item shows it struck through in the same position; unticking it shows it normal again. *(automated)*
- **AC-6** Pressing an item's Delete button removes it immediately, with no confirmation, and leaves the other items in order. *(automated)*
- **AC-7** Two items with the same text can both be added and are ticked and deleted independently. *(automated)*
- **AC-8** Items and their done state are the same after a page reload, and after `docker compose down` followed by `docker compose up`. *(automated)*
- **AC-9** AC-2, AC-5 and AC-6 work with JavaScript disabled in the browser. *(automated)*

## Non-goals

- More than one list, reordering, due dates, editing an item's text, or undo.
- Sign-in, multiple users, or exposure to the internet.
- Mobile-specific layout beyond what plain HTML gives.

## Stack and shape

- Language and framework: TypeScript on Node 22, Hono, server-rendered HTML. Every action is a plain HTML form that posts and then redirects back to `/`. No client-side JavaScript is required.
- Storage: SQLite through `better-sqlite3`, file `/data/checklist.db` on the named volume `checklist-data`.
- Services in `compose.yaml`: `app`, the web page on port 8080.
- Configuration and secrets: `APP_PORT` (default 8080), `DB_PATH` (default `/data/checklist.db`). No secrets.
- Test seams: the page in a browser (Playwright against `docker compose up`, the acceptance suite), and the item store's public functions (Vitest unit tests for trimming and length rules).

## Where it runs

- Building: `mac` for every issue.
- Running the finished tool: `docker compose up` on my Mac.

## Open questions

None.
