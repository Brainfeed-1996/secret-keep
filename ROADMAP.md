# Feuille de route SECRET KEEP

## Phase 1 — MVP (Semaines 1-4)

### Semaine 1 : Infrastructure
- [x] Initialisation repo & structure
- [x] Docker Compose complet (Postgres + Redis + Backend + Frontend)
- [x] CI/CD baseline (lint + test)
- [x] Documentation initiale

### Semaine 2 : Backend Core
- [ ] Modèles de données complets (GORM)
- [ ] API REST CRUD secrets
- [ ] Authentification JWT + mTLS
- [ ] Chiffrement AES-256-GCM

### Semaine 3 : Sécurité & Audit
- [ ] RBAC/ABAC avec Casbin
- [ ] Logging audit append-only
- [ ] Rate limiting & WAF
- [ ] Tests d'intégration

### Semaine 4 : Frontend
- [ ] UI Dashboard (dark mode)
- [ ] CRUD secrets interface
- [ ] Gestion policies visuelle
- [ ] Logs d'audit temps réel

## Phase 2 — Production Ready (Semaines 5-8)

### Semaine 5-6 : Haute disponibilité
- [ ] Multi-région / DR
- [ ] Backup automatique chiffré
- [ ] Scaling horizontal
- [ ] Observabilité (Prometheus + Grafana)

### Semaines 7-8 : Compliance
- [ ] SOC 2 Type II ready
- [ ] GDPR compliance
- [ ] Audit externe
- [ ] Penetration testing

## Phase 3 — Enterprise (Semaines 9-12)

### Semaines 9-10 : Intégrations
- [ ] Plugin Kubernetes
- [ ] Terraform Provider
- [ ] SDKs (Go, Python, JS)
- [ ] Webhook system

### Semaines 11-12 : Avancé
- [ ] HSM support (AWS CloudHSM, HashiCorp Vault)
- [ ] Secret sharing (Shamir's Secret Sharing)
- [ ] Zero-knowledge architecture
- [ ] ML anomaly detection
