# Architecture SECRET KEEP

## Vue d'ensemble

```
┌───────────────┐    ┌──────────────┐    ┌─────────────────┐
│   Frontend    │───▶│    Nginx     │───▶│   Backend API   │
│  React/Vite   │    │Reverse Proxy │    │   (Go/Gin)      │
└───────────────┘    └──────────────┘    └────────┬────────┘
                                                 │
              ┌───────────────────────────────────┼───────────────────┐
              │                                   │                   │
              ▼                                   ▼                   ▼
    ┌───────────────────┐            ┌──────────────────┐  ┌─────────────────┐
    │   PostgreSQL      │            │      Redis       │  │  Secret Store   │
    │ (Secrets, Audit,  │            │ (Cache, Sessions)│  │ (Envelope KMS)  │
    │  Policies, RBAC)  │            └──────────────────┘  └─────────────────┘
    └───────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│                         SERVICES AUXILIAIRES                              │
│  ┌─────────────────────┐  ┌─────────────────────┐  ┌──────────────────┐  │
│  │  Worker Background  │  │   Scheduler Cron    │  │   Metrics Exporter│  │
│  │  (rotation, cleanup)│  │  (rotations auto)   │  │   (Prometheus)    │  │
│  └─────────────────────┘  └─────────────────────┘  └──────────────────┘  │
└──────────────────────────────────────────────────────────────────────────┘
```

## Décomposition en microservices

### 1. API Gateway / Backend Principal (`server/`)
- Authentification (JWT + mTLS)
- Endpoints REST + gRPC
- Validation des requêtes
- Orchestration

### 2. Service Cryptographique (`crypto-service/`)
- Gestion des clés (DEK, KEK)
- Chiffrement / déchiffrement
- Rotation de clés
- HSM integration (optionnel)

### 3. Service d'Audit (`audit-service/`)
- Collecte des événements
- Journal immuable
- Recherche & alerting

### 4. Service de Rotation (`rotation-service/`)
- Planification des rotations
- Exécution des rotations
- Notification

## Flux de données

### Création d'un secret

```
Client → API → Validation → Crypto Service → Chiffrement → PostgreSQL → Audit Log → Réponse
```

### Récupération d'un secret

```
Client → API → AuthN/Z → Cache Redis → SQL Query → Déchiffrement → Audit Log → Réponse
```

### Rotation automatique

```
Scheduler → Rotation Service → Crypto Service → PostgreSQL Update → Audit Log → Notification
```

## Modèle de données

```
secrets (PK: id)
  ├── tenant_id (FK: tenants)
  ├── name, description
  ├── status: active | rotated | pending_revocation
  ├── created_at, updated_at
  └── current_version_id (FK: secret_versions)

secret_versions (PK: id)
  ├── secret_id (FK: secrets)
  ├── version_number
  ├── encrypted_value (BYTEA)
  ├── encrypted_dek (BYTEA) - Clé de chiffrement chiffrée par KEK
  ├── algorithm, created_at

tenants (PK: id)
  ├── name, slug
  ├── encryption_key_id (KEK principale)
  ├── status, created_at

policies (RBAC/ABAC)
  ├── tenant_id, principal (user/service)
  ├── actions, resources, conditions
  └── effect: allow | deny

audit_events (append-only)
  ├── tenant_id, actor_id, action
  ├── resource_type, resource_id
  ├── ip_address, user_agent
  ├── metadata (JSONB)
  └── created_at
```
