# Tradeoffs & Décisions Architecturales

## 1. Choix du langage : Go vs Rust

**Décision** : Go

**Raison** : Écosystème mature en sécurité (Vault, Keycloak en Go), rapidité de développement, excellent support concurrentiel natif, déploiement simplifié (binaire statique).

**Compromis** : Rust offre plus de garanties de sécurité mémoire mais implique une courbe d'apprentissage plus longue et un écosystème moins mature pour les patterns de sécurité courantes.

## 2. Base de données : PostgreSQL uniquement vs PostgreSQL + TimescaleDB

**Décision** : PostgreSQL avec pgvector pour les métadonnées.

**Raison** : Simplicité opérationnelle. Les logs d'audit peuvent être partitionnés par date natiquement. pgvector permet la recherche sémantique future.

**Compromis** : TimescaleDB optimisé pour les time-series mais ajoute une complexité opérationnelle.

## 3. Chiffrement : Application-level vs Transparent (TDE)

**Décision** : Chiffrement application-level.

**Raison** : Contrôle total sur les clés, pas de confiance aveugle dans l'infrastructure. Permet un chiffrement différencié par locataire.

**Compromis** : Complexité accrue dans l'application. Performance impact négligeable avec AES-NI.

## 4. Architecture : Monolith modulaire vs Microservices

**Décision** : Monolith modulaire avec interfaces claires.

**Raison** : Complexité réduite pour le MVP, déploiement simplifié. Les boundaries sont définies pour permettre une extraction future en microservices.

**Compromis** : Scaling granulaire impossible initialement, mais suffisant pour < 1000 req/s.

## 5. Cache : Redis vs Memcached

**Décision** : Redis.

**Raison** : Structures de données riches, persistence optionnelle, support pub/sub pour les événements temps réel.

**Compromis** : Légèrement plus gourmand en mémoire.

## 6. Frontend : React vs Svelte

**Décision** : React avec TypeScript.

**Raison** : Écosystème mature, librairies de sécurité disponibles, facilitateur de recrutement.

**Compromis** : Bundle initial plus lourd que Svelte, acceptable pour une application enterprise.

## 7. AuthN : JWT stateless vs Sessions stateful

**Décision** : JWT avec refresh tokens + sessions optionnelles pour mTLS.

**Raison** : Scalabilité horizontale, support mobile/SPA, compatibilité microservices.

**Compromis** : Révocation immédiate complexe (nécessite une denylist Redis).

## 8. Logging : ELK vs Loki

**Décision** : Loki + Promtail + Grafana.

**Raison** : Coût réduit, intégration native avec Prometheus, suffisant pour les volumes attendus.

**Compromis** : Fonctionnalités de recherche moins avancées qu'ELK.
