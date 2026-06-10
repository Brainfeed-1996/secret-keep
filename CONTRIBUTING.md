# Contribuer à SECRET KEEP

## Setup

```bash
git clone https://github.com/<org>/secret-keep.git
cd secret-keep
cp .env.example .env
make init
```

## Workflow

1. Créer une branche `feature/xxx` ou `fix/xxx`
2. Commits conventionnels (feat, fix, docs, chore, test, refactor, security)
3. Ouvrir une PR avec description détaillée
4. Review obligatoire (2 reviewers minimum)
5. CI doit passer (lint + test + security scan)
6. Merge via squash

## Standards de code

### Backend (Go)
```bash
make lint
make test
```

- `gofmt` obligatoire
- Pas de `printf` debugging en production
- Tests unitaires pour toute nouvelle fonctionnalité
- Commentaires en français

### Frontend (TypeScript/React)
```bash
cd frontend
npm run lint
npm run typecheck
npm run test
```

- Composants fonctionnels + hooks uniquement
- Types stricts (pas de `any`)
- CSS-in-JS évité (préférer TailwindCSS)
- Accessibilité (ARIA labels)

## Sécurité

- Sanitization systématique des inputs
- Pas de secrets dans les commits
- patching immédiat pour les vulnérabilités HIGH/CRITICAL

## Questions

Ouvrir une issue ou contacter **dev@secret-keep.io**
