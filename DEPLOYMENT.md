# Guide de Déploiement — SECRET KEEP

## Prérequis

- Docker 24+ & Docker Compose 2.20+
- 4 GB RAM minimum
- 20 GB disque

## Déploiement local

```bash
git clone https://github.com/<org>/secret-keep.git
cd secret-keep
cp .env.example .env  # Modifier les secrets
make dev
```

## Déploiement production

### Kubernetes

```bash
helm install secret-keep ./deploy/helm --namespace security --create-namespace
```

### Variables d'environnement critiques

| Variable | Description | Exemple |
|----------|-------------|---------|
| `DATABASE_URL` | Connexion PostgreSQL | `postgres://user:pass@host:5432/db?sslmode=require` |
| `REDIS_URL` | Connexion Redis | `redis://:pass@host:6379/0` |
| `JWT_SECRET` | Secret JWT (min 64 chars) | `openssl rand -base64 64` |
| `ENCRYPTION_MASTER_KEY` | KEK maître | `openssl rand -base64 32` |
| `VAULT_ADDR` | HashiCorp Vault URL | `https://vault.company.com` |
| `VAULT_TOKEN` | Token Vault | `hvs.xxx` |

### Sécurité production

1. Rotate tous les secrets par défaut
2. Configurez TLS 1.3 pour tous les endpoints
3. Activez mTLS pour service-to-service
4. Configurez un WAF (Cloudflare, AWS WAF)
5. Démarrez le backup automatisé
6. Configurez les alertes (PagerDuty, Opsgenie)

## Monitoring

- **Métriques** : Prometheus + Grafana
- **Logs** : Loki + Promtail
- **Traces** : OpenTelemetry + Jaeger
- **Alerting** : Alertmanager avec routing par sévérité

## Backup & Recovery

- Snapshot PostgreSQL quotidien
- Backup KEK chiffrées dans vault externe
- Test de restore mensuel
- RTO cible 4h, RPO cible 15min

## Scaling

- Horizontal Pod Autoscaler sur CPU > 60%
- Redis Cluster pour cache distribué
- PostgreSQL read replicas pour les queries
- CDN pour le frontend
