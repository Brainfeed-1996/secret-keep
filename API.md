# API Documentation — SECRET KEEP

Base URL: `http://localhost:8080/api/v1`

## Authentification

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "admin@secret-keep.local",
  "password": "password"
}
```

Réponse :
```json
{
  "access_token": "eyJhbG...",
  "refresh_token": "eyJhbG...",
  "token_type": "Bearer",
  "expires_in": 900,
  "user": { "id": "...", "email": "...", "role": "admin" }
}
```

### Refresh
```http
POST /auth/refresh
Refresh-Token: <refresh_token>
```

## Secrets

### Lister les secrets
```http
GET /secrets?tag=env:prod&status=active
Authorization: Bearer <token>
```

### Créer un secret
```http
POST /secrets
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "database-password",
  "description": "Mot de passe DB production",
  "value": "super-secret-value",
  "tags": {"env": "prod", "team": "backend"},
  "rotation_policy": {"interval_days": 90}
}
```

### Récupérer un secret
```http
GET /secrets/{id}
Authorization: Bearer <token>
```

### Mettre à jour un secret
```http
PUT /secrets/{id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "description": "Mis à jour",
  "tags": {"env": "staging"}
}
```

### Supprimer un secret
```http
DELETE /secrets/{id}
Authorization: Bearer <token>
```

### Effectuer une rotation
```http
POST /secrets/{id}/rotate
Authorization: Bearer <token>
```

## Policies

### Lister les policies
```http
GET /policies
Authorization: Bearer <token>
```

### Créer une policy
```http
POST /policies
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "read-only-dev",
  "effect": "allow",
  "actions": ["read"],
  "resources": ["secret:dev-*"],
  "principals": ["user:dev-*"],
  "priority": 100,
  "conditions": {"ip_range": "10.0.0.0/8"}
}
```

## Audit

### Logs d'audit
```http
GET /audit/logs?start_date=...&end_date=...&action=CREATE_SECRET
Authorization: Bearer <token>
```

## Codes HTTP

| Code | Description |
|------|-------------|
| 200 | Succès |
| 201 | Créé |
| 204 | Supprimé |
| 400 | Requête invalide |
| 401 | Non authentifié |
| 403 | Non autorisé |
| 404 | Non trouvé |
| 409 | Conflit (secret existe déjà) |
| 429 | Rate limit |
| 500 | Erreur serveur |

## Rate Limiting

- 100 requêtes/minute par utilisateur
- 1000 requêtes/heure par tenant
- Headers: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`
