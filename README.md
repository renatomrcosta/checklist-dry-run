# Project template

Starting point for personal tools built with the spec → slice → build-loop workflow. Stack-neutral: it fixes only how a project builds, tests, and runs.

- `Makefile`: the interface for every action (`make` lists targets).
- `Dockerfile` and `compose.yaml`: every tool runs with `docker compose up`, on this Mac, a cloud box, or a home lab.
- `.github/workflows/ci.yml`: one Linux job, `check`: `make check`, the spec parity check, and `make acceptance` against the Docker stack.
- `scripts/spec_parity.py`: keeps tests and `docs/spec.md` in agreement on acceptance check IDs.
- `docs/spec.md` and `AGENTS.md`: skeletons filled in by `write-spec` and the walking-skeleton issue.

Create a project with the `new-project` skill rather than by hand.
