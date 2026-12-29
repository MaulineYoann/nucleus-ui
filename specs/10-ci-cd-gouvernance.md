# CI/CD et gouvernance

## Pipeline GitHub Actions

Sur pull request :

1. Installation pnpm avec cache.
2. Lint et format check.
3. Typecheck package, docs, consumer-test.
4. Tests unitaires et RTL.
5. Build package et documentation.
6. Tests Playwright critiques.
7. Vérification du tarball et taille de bundle.
8. Changeset présent si l’API publique ou le comportement change.

Sur `main` et avant release :

- Matrice React 18 et 19 complète.
- Playwright navigateurs élargis selon temps disponible.
- Consumer-test depuis tarball.
- Audit des dépendances et provenance de release.

La CI doit rester lisible. Un pipeline de 40 minutes pour un correctif de documentation tue les contributions.

## Branches

- `main` toujours publiable en alpha/bêta selon statut.
- Branches courtes par sujet : `feat/dialog`, `fix/select-focus`, `docs/button`.
- Pas de branche `develop` permanente en V1, sauf besoin réel.
- Protection de `main` : PR, CI verte, revue pour API publique et accessibilité.

## Commits et PR

Convention de commits claire, par exemple Conventional Commits, sans en faire une religion. Le message dit le changement et le pourquoi quand ce n’est pas évident.

Une PR contient :

- problème et solution ;
- captures ou vidéo pour la documentation visuelle ;
- tests ajoutés ;
- impact accessibilité ;
- changeset si nécessaire ;
- limites connues.

## Code review

Revue renforcée pour :

- nouvel export public ;
- changement de clavier, focus ou ARIA ;
- dépendance ajoutée ;
- breaking change ;
- code de portail, scroll lock, dismissal, positionnement.

En solo, la revue peut être une relecture différée avec checklist. L’important est de ne pas fusionner l’API publique à chaud sans trace.

## Breaking changes

Avant 1.0 : annoncés dans le changelog, migration courte si l’alpha a des utilisateurs. Après 1.0 : majeure, guide de migration, dépréciation préalable quand possible.

Un changement de comportement clavier ou ARIA peut être breaking même si les types ne changent pas.

## Contribution

Fichiers attendus avant ouverture publique large :

- `CONTRIBUTING.md` : installation, tests, conventions, accessibilité, changesets.
- Code de conduite.
- Templates d’issue : bug, demande de composant, accessibilité.
- Template de PR.
- Politique de sécurité et canal de signalement.

Ne pas accepter un nouveau composant sans fiche, pattern d’accessibilité, tests et documentation. La générosité ne doit pas dégrader la surface.

## Sécurité supply chain

- Lockfile commité, mises à jour revues.
- Dépendances minimales, audit régulier.
- Actions GitHub épinglées ou au minimum versions majeures de confiance, permissions minimales.
- Publication npm avec provenance et droits limités.
- Aucun secret dans le repo, les logs ou le tarball.
- Revue des scripts d’installation des dépendances quand ils apparaissent.

## Gouvernance

Mainteneur initial : Yoann. Décisions structurantes consignées en ADR ou dans ce dossier. Si des contributeurs réguliers arrivent, définir qui peut approuver API publique, releases et changements d’accessibilité.

Le projet doit pouvoir survivre à une pause : documentation, roadmap, issues étiquetées, statut honnête dans le README.
