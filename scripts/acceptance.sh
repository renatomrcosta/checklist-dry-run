#!/usr/bin/env bash
# Acceptance tests run against the stack started by `make acceptance`, at $ACCEPTANCE_URL.
# Browser tests live in acceptance/; their names start with the AC ID they prove.
set -euo pipefail
: "${ACCEPTANCE_URL:?set by make acceptance}"
npx playwright install chromium
npm run acceptance
