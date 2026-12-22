#!/usr/bin/env bash
# Acceptance tests run against the stack started by `make acceptance`, at $ACCEPTANCE_URL.
# Placeholder: checks that the app answers. The walking skeleton replaces it with the
# project's real acceptance suite (for a web app, browser tests such as Playwright),
# whose test names start with the AC ID they prove.
set -euo pipefail
: "${ACCEPTANCE_URL:?set by make acceptance}"
curl --fail --silent --show-error --retry 5 --retry-connrefused --retry-delay 1 "$ACCEPTANCE_URL/" > /dev/null
echo "acceptance: $ACCEPTANCE_URL answers"
