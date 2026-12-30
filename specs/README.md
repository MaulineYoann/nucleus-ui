# Nucleus UI — Dossier de spécifications

> **Dossier de conception figé au 29 décembre 2026.** Il documente les décisions de départ et n’est plus maintenu au fil du code. En cas d’écart, le code typé et la documentation déployée font foi.

Version du dossier : 0.1 — 29 décembre 2026  
Statut : conception figée, avant implémentation.  
Objet : bibliothèque React headless, accessible, composable et type-safe, publiable sur npm sous licence MIT.

## Comment lire ce dossier

1. [Décisions et arbitrages](00-decisions-et-arbitrages.md) — les choix structurants, leurs compromis et les points que Yoann doit encore trancher.
2. [Vision et positionnement](01-vision-positionnement.md)
3. [Cahier des charges fonctionnel](02-cahier-des-charges-fonctionnel.md)
4. [Architecture du monorepo](03-architecture-monorepo.md)
5. [Conventions API et TypeScript](04-conventions-api-typescript.md)
6. [Accessibilité](05-accessibilite.md)
7. [Composants V1](06-composants-v1.md) — fiches détaillées des 15 composants.
8. [Tests et qualité](07-tests-qualite.md)
9. [Documentation](08-documentation.md)
10. [Distribution npm](09-distribution-npm.md)
11. [CI/CD et gouvernance](10-ci-cd-gouvernance.md)
12. [Roadmap et Definition of Done](11-roadmap-definition-of-done.md)
13. [Risques](12-risques.md)

## Résumé exécutif

Nucleus UI ne vend pas un look. Elle vend des comportements difficiles à refaire correctement : clavier, focus, états, sémantique, formulaires, overlays et API prévisibles. Le développeur garde la main sur le design.

Trois avertissements dès le départ :

- **15 composants « aboutis » ne sont pas une petite V1.** Select, Dialog, Popover et Tooltip concentrent l’essentiel du risque. La roadmap impose donc alpha, bêta, puis 1.0. Publier tôt ne veut pas dire promettre stable tôt.
- **Headless ne veut pas dire zéro décision visuelle dans la documentation.** Les exemples doivent être beaux et accessibles, mais aucun CSS ne doit fuiter dans le package.
- **Le nom n’est pas sécurisé.** Vérification du 29 décembre 2026 : `npm view @nucleus-ui/react` retourne 404, donc ce package scoped n’était pas publié à cette date. Cela ne garantit ni la disponibilité de l’organisation npm `nucleus-ui`, ni l’absence de marque ou de projet homonyme. Le package non scoped `nucleus-ui` existe déjà en version 0.0.0. Avant tout branding public, créer ou vérifier l’organisation npm et faire une recherche de marque minimale.

## Versions vérifiées

Vérification npm du 29 décembre 2026 (`npm view <package> version`) :

| Outil                  | Version latest constatée |
| ---------------------- | -----------------------: |
| react / react-dom      |                   19.3.1 |
| typescript             |                    7.1.2 |
| vite                   |                    8.4.6 |
| @vitejs/plugin-react   |                    6.4.0 |
| vitest                 |                    5.1.2 |
| @testing-library/react |                   16.3.3 |
| @playwright/test       |                   1.66.1 |
| next                   |                   16.5.3 |
| turbo                  |                  2.11.18 |
| @changesets/cli        |                    3.2.0 |

Ces chiffres datent le dossier. Ils n’imposent pas d’installer les dernières versions le jour du bootstrap : chaque montée majeure doit être testée, surtout TypeScript, Vite et Next.js, dont les changements peuvent casser plugins, types ou build. Le lockfile fera foi.

## Principes non négociables

- HTML natif d’abord, ARIA seulement quand le natif ne suffit pas.
- Aucun style imposé, aucun CSS obligatoire, aucune dépendance à Tailwind.
- API homogène : contrôlé/non contrôlé, `className`, `style`, refs, props natives pertinentes, `data-state`, `data-disabled`.
- Pas de `asChild`/Slot en V1. Polymorphisme `as` limité aux cas où il ne détruit ni sémantique ni typage.
- Tests de comportement, pas seulement de rendu.
- Compatibilité React 18 et 19 prouvée par une matrice réelle, pas déclarée dans le README.
- Pas d’abstraction partagée sans deuxième usage réel.
