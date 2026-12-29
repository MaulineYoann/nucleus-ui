# Risques

## Risques techniques

### Select inaccessible ou fragile

Probabilité élevée, impact élevé. Mitigation : périmètre limité, prototype tôt, tests lecteur d’écran, option de report. Signal d’alerte : typeahead, scroll et focus se contredisent.

### Overlays et focus

Dialog, Popover, Tooltip et Select concentrent portail, dismissal, scroll et retour de focus. Mitigation : primitives testées, Playwright, pas d’imbrication promise avant preuve.

### Positionnement maison insuffisant

Sans moteur de collision, certains placements seront faux près des bords. Mitigation : promesses limitées, exemples honnêtes, révision vers micro-dépendance si les issues le prouvent.

### Types polymorphiques illisibles

Le `as` peut produire des erreurs TypeScript incompréhensibles. Mitigation : limiter à Button, tests de types, alternative composants séparés si nécessaire.

### React 18 et 19 divergent

Refs, types et hydratation peuvent casser un seul côté. Mitigation : matrice réelle, éviter les API exclusives dans le cœur.

### Build et déclarations

Un bundle correct avec des `.d.ts` faux reste un mauvais package. Mitigation : consumer-test typé depuis tarball, inspection des exports.

### SSR et hydratation

Portails et ids peuvent créer des mismatches. Mitigation : aucun accès DOM au rendu, exemples Next.js testés.

## Risques accessibilité

- Croire qu’axe suffit.
- Ajouter ARIA là où le natif suffisait.
- Oublier le retour de focus.
- Rendre un contenu fermé encore focusable.
- Fournir des exemples beaux mais contrastes ou focus insuffisants.
- Promettre WCAG sans préciser la part de l’intégrateur.

Mitigation : pattern nommé par composant, tests clavier, sessions lecteur d’écran, documentation des responsabilités.

## Risques produit

### Clone sans différenciation

Le marché a déjà des primitives solides. Mitigation : documentation exemplaire, honnêteté sur le natif, exemples multiples, maintenance transparente.

### Périmètre trop large pour un mainteneur solo

15 composants, doc, npm, support : c’est un produit, pas un week-end. Mitigation : alpha/bêta, refus de nouveaux composants, périmètre 1.0 ajustable.

### Nom déjà pris ou générique

`nucleus-ui` non scoped existe déjà. Le scope doit être vérifié. Mitigation : sécuriser avant branding, garder un nom de rechange.

### Adoption faible

Peu d’utilisateurs au début peut démotiver ou, pire, pousser à ajouter des fonctionnalités au hasard. Mitigation : objectif portfolio et qualité d’abord, feedback ciblé, pas de course aux étoiles.

## Risques maintenance

- Issues d’accessibilité exigeantes mais légitimes.
- Changements navigateurs et React.
- Dépendances de build qui cassent.
- Documentation qui dérive de l’API.
- Breaking changes mal annoncés.

Mitigation : petite surface, CI, changesets, exemples compilés, politique de support claire, pauses assumées dans le README si nécessaire.

## Risques compatibilité

- ESM only exclut certains environnements.
- React 18 finit par coûter plus qu’il ne rapporte.
- Safari et iOS révèlent des comportements de focus et de scroll différents.
- Les formulaires custom ne suivent pas toujours reset et validation native.

Mitigation : choix écrits, matrice navigateur, limites documentées, majeures propres quand il faut couper.

## Décisions à surveiller

| Décision | Signal de révision |
|---|---|
| Pas de Turborepo au départ | CI lente ou packages supplémentaires |
| Vite library mode | Déclarations ou bundle problématiques |
| Next.js docs | Doc surtout statique ou build trop lourd |
| Select custom | Tests accessibilité non verts |
| `as` limité | Demandes récurrentes de composition |
| Package unique | Taille ou versions indépendantes demandées |
| ESM only | Utilisateurs réels bloqués |
| Zéro dépendance runtime | Positionnement ou focus trop fragiles |
| React 18 + 19 | Coût de matrice supérieur au bénéfice |
| Nom Nucleus UI | Scope, marque ou confusion |

## Risque principal

Le risque principal est de vouloir prouver trop de choses à la fois : design system, accessibilité, npm, documentation, portfolio, open source. La parade est simple : peu de promesses, tenues complètement, dans un ordre qui laisse des portes de sortie.
