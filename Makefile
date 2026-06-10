.PHONY: help init build test lint dev clean

help: ## Affiche l'aide
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-30s\033[0m %s\n", $$1, $$2}'

init: ## Initialise l'environnement de développement
	@echo "Initialisation Secret Keep..."
	cp .env.example .env 2>/dev/null || true
	cd backend && go mod download
	cd frontend && npm ci
	@echo "Prêt !"

build: ## Build tous les services
	@echo "Build backend..."
	cd backend && go build -o /tmp/secret-keep-api ./cmd/api/main.go
	@echo "Build frontend..."
	cd frontend && npm run build
	@echo "Build terminé"

test: ## Lance tous les tests
	@echo "Tests backend..."
	cd backend && go test ./... -v
	@echo "Tests frontend..."
	cd frontend && npm test
	@echo "Tous les tests passés ✓"

lint: ## Lint tous les services
	@echo "Lint backend..."
	cd backend && go fmt ./...
	cd backend && go vet ./...
	@echo "Lint frontend..."
	cd frontend && npm run lint

dev: ## Démarre l'environnement de développement
	docker compose up --build

clean: ## Nettoie l'environnement
	docker compose down -v
	rm -rf backend/bin frontend/dist
	@echo "Nettoyage terminé"
