# Politique de Sécurité — SECRET KEEP

## Reporting de vulnérabilités

Merci de signaler toute vulnérabilité à **security@secret-keep.io** (PGP key disponible sur demande).

## Modèle de Menaces

### Acteurs malveillants
- **Attaquant externe** : Accès non autorisé via Internet
- **Initié** : Utilisateur légitime avec droits excessifs
- **Supply chain** : Compromission des dépendances

### Actifs critiques
- Secrets stockés (mots de passe, clés API, certificats)
- Clés de chiffrement maîtresses (KEK)
- Logs d'audit (intégrité)
- Données d'authentification

### Menaces identifiées

| Menace | Impact | Probabilité | Mitigation |
|--------|--------|-------------|------------|
| Exfiltration de secrets | Critique | Moyen | Chiffrement AES-256-GCM, access controls stricts |
| Attaque par force brute | Élevé | Élevé | Rate limiting, MFA, compte à verrouillage |
| Man-in-the-middle | Critique | Faible | mTLS obligatoire, TLS 1.3 |
| Injection SQL | Élevé | Moyen | ORM avec requêtes paramétrées |
| Déni de service | Moyen | Élevé | Rate limiting, WAF, autoscaling |
| Fuite par logs | Élevé | Moyen | Sanitization systématique, pas de secrets en clair |
| Compromission supply chain | Critique | Faible | SBOM, audits automatisés, pin versions |

## Pratiques Cryptographiques

### Algorithmes autorisés
- **Chiffrement symétrique** : AES-256-GCM uniquement
- **KDF** : Argon2id (mémoire: 64MB, itérations: 3, parallélisme: 2)
- **Hashing mots de passe** : Argon2id + salt unique par utilisateur
- **Signatures** : Ed25519
- **TLS** : TLS 1.3 uniquement (désactivation TLS 1.1/1.2)
- **gRPC** : mTLS obligatoire entre services

### Gestion des clés
- Hierarchical Key Wrapping (HKEK)
- Rotation automatique tous les 90 jours
- Clés jamais exposées en clair
- Sauvegarde chiffrée par envelope séparée

### Secrets en transit
- TLS 1.3 avec cipher suites préférés
- Authentification service-to-service par certificats clients
- JWT avec algorithme RS256 (pas HS256 en production)

## Audit & Conformité

### Événements audités
- Toute authentification (succès + échec)
- Toute création/modification/suppression de secret
- Toute modification de policy
- Accès à un secret (lecture)
- Changements de configuration
- Actions d'administration

### Rétention
- 12 mois en hot storage (PostgreSQL)
- Archive 7 ans en cold storage (S3 Glacier)
- Protection WORM pour les archives

### Conformité cible
- [ ] SOC 2 Type II
- [ ] ISO 27001
- [ ] GDPR Article 32 (chiffrement)
- [ ] PCI DSS (pour les paiements)

## Checklist de sécurité

### Développement
- [ ] SAST (Semgrep) sur tous les PRs
- [ ] Dependency scan (Trivy, Grype)
- [ ] Secret scanning (Gitleaks)
- [ ] Tests de sécurité automatisés

### Déploiement
- [ ] Image scanning
- [ ] Runtime security (Falco)
- [ ] Network policies Kubernetes
- [ ] Secrets externes (HashiCorp Vault)

### Opérations
- [ ] Monitoring comportemental
- [ ] Alerting anomalie
- [ ] Runbook incident
- [ ] Tabletop exercises trimestriels
