# Secret Keep

Plateforme enterprise de gestion de secrets, de clés cryptographiques et de configuration sécurisée. Architecture microservices, sécurité by-design, observabilité complète.

## Démarrage rapide

```bash
git clone https://github.com/<org>/secret-keep.git
cd secret-keep
cp .env.example .env
make dev
```

- **Frontend** → http://localhost:3000
- **API** → http://localhost:8080
- **Credentials demo** → `admin@secret-keep.local` / `admin123`

## Stack

- **Backend** : Go 1.23 + Gin + gRPC + libsodium
- **Frontend** : React 18 + TypeScript + Vite + TailwindCSS
- **Data** : PostgreSQL 16 + Redis 7
- **Infra** : Docker Compose + Nginx
- **Sécurité** : AES-256-GCM, Argon2id, JWT + mTLS, RBAC/ABAC

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) — Architecture détaillée
- [TRADEOFFS.md](TRADEOFFS.md) — Compromis techniques
- [SECURITY.md](SECURITY.md) — Modèle de menaces & audit
- [API.md](API.md) — Documentation API
- [DEPLOYMENT.md](DEPLOYMENT.md) — Guide de déploiement
