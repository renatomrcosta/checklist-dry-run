# checklist-dry-run

A one-page personal checklist, built to run the spec → slice → build-loop workflow end to end once.

## Where things are decided

- **Spec:** `docs/spec.md` is the source of truth. Acceptance checks have permanent IDs (`AC-n`). Only a spec thread edits it, through `write-spec`; builders never do.
- **Work items:** Linear team `XUN`, project `checklist-dry-run`. Each issue's Agent notes hold the files, interfaces and expected values to use.

## Build and test

Every action goes through the `Makefile`; run `make` to list targets. CI calls the same targets. When you add a repeatable action, add a target with a `## description` and use it in docs and CI.

| Action | Command |
|---|---|
| First-time setup | `make setup` |
| What CI runs; must pass before a PR | `make check` |
| Start the stack in Docker and run the acceptance tests | `make acceptance` |
| Run it locally | `make run` (stop with `make down`) |

## Tests

- A test that proves an acceptance check starts its name with the check's ID, such as `AC-3 rejects an empty title`. `make spec-parity` checks this, and CI fails when a check loses its test.
- Acceptance tests run against the Docker stack, at the URL in `$ACCEPTANCE_URL`.

## Code layout

<Filled in by the walking-skeleton issue: modules, where logic and tests go, naming.>
