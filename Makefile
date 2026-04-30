.PHONY: help build up down test lint migrate ingest-feed analyze-impact

help:
	@echo "Regulatory Change Feed - Management Commands"
	@echo "------------------------------------------"
	@echo "build              : Build all service containers"
	@echo "up                 : Start all services in the background"
	@echo "down               : Stop all services"
	@echo "test               : Run all tests (Unit + Integration)"
	@echo "lint               : Run linting checks"
	@echo "migrate            : Run database migrations"
	@echo "ingest-feed        : Simulate ingestion of regulatory updates"
	@echo "analyze-impact     : Run impact analysis on current regulations"

build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

test:
	pytest tests/unit tests/integration
	npm test --prefix apps/web

lint:
	flake8 apps/api apps/worker core
	npm run lint --prefix apps/web

migrate:
	docker-compose exec api alembic upgrade head

ingest-feed:
	docker-compose exec api python scripts/ingest/run.py --source global

analyze-impact:
	docker-compose exec api python scripts/analyze/run.py --all
