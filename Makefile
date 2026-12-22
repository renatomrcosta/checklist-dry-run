# Every action goes through this Makefile; CI calls the same targets.
# The walking-skeleton issue replaces the placeholder recipes with the project's stack.

APP_PORT ?= 8080
export APP_PORT

.DEFAULT_GOAL := help
.PHONY: help setup check lint test acceptance run docker-build up down spec-parity

help: ## List targets
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-14s %s\n", $$1, $$2}'

setup: ## First-time local setup: create .env from .env.example
	@test -f .env || cp .env.example .env

check: spec-parity lint test ## What CI runs on every PR; must pass before a PR

lint: ## Static checks (placeholder until the walking skeleton)
	@echo "lint: not set up yet"

test: ## Unit and integration tests (placeholder until the walking skeleton)
	@echo "test: not set up yet"

acceptance: ## Start the stack in Docker and run the acceptance tests against it
	@docker compose up -d --build --wait; status=0; \
	  ACCEPTANCE_URL=http://localhost:$(APP_PORT) ./scripts/acceptance.sh || status=$$?; \
	  docker compose down; exit $$status

run: up ## Run the tool locally (in Docker)

docker-build: ## Build the Docker image
	docker compose build

up: ## Start the stack in the background
	docker compose up -d --build --wait
	@echo "Running on http://localhost:$(APP_PORT)"

down: ## Stop the stack
	docker compose down

spec-parity: ## Check tests against the spec's acceptance checks (STRICT=1: every automated check needs a test; BASE=<ref>: no check may lose its test)
	@python3 scripts/spec_parity.py $(if $(STRICT),--strict) $(if $(BASE),--base $(BASE))
