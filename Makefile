# Every action goes through this Makefile; CI calls the same targets.

APP_PORT ?= 8080
export APP_PORT
ACCEPTANCE_PROJECT ?= checklist-acceptance
ACCEPTANCE_PORT ?= 8181

.DEFAULT_GOAL := help
.PHONY: help setup check lint test acceptance run docker-build up down spec-parity

help: ## List targets
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-14s %s\n", $$1, $$2}'

setup: ## First-time local setup: create .env, install dependencies and the test browser
	@test -f .env || cp .env.example .env
	npm ci
	npx playwright install chromium

node_modules: package.json package-lock.json
	npm ci
	touch node_modules

check: spec-parity lint test ## What CI runs on every PR; must pass before a PR

lint: node_modules ## Type checks
	npm run lint

test: node_modules ## Unit tests
	npm test

acceptance: node_modules ## Start the stack in Docker and run the acceptance tests against it
	@docker compose -p $(ACCEPTANCE_PROJECT) down -v
	@ALLOW_TEST_RESET=1 APP_PORT=$(ACCEPTANCE_PORT) docker compose -p $(ACCEPTANCE_PROJECT) up -d --build --wait; status=$$?; \
	  if [ $$status -eq 0 ]; then \
	    ALLOW_TEST_RESET=1 APP_PORT=$(ACCEPTANCE_PORT) ACCEPTANCE_PROJECT=$(ACCEPTANCE_PROJECT) ACCEPTANCE_URL=http://localhost:$(ACCEPTANCE_PORT) ./scripts/acceptance.sh || status=$$?; \
	  fi; \
	  docker compose -p $(ACCEPTANCE_PROJECT) down -v; exit $$status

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
