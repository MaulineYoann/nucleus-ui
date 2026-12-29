# Distribution npm

## Nom et disponibilité

Nom envisagé : `@nucleus-ui/react`.

Vérification du 29 décembre 2026 : `npm view @nucleus-ui/react` retourne 404. Le package scoped n’était donc pas publié à cette date. Cela ne réserve ni le scope, ni l’organisation, ni la marque. Le package non scoped `nucleus-ui` existe déjà en version 0.0.0.

Avant publication : créer ou vérifier l’organisation npm, activer l’authentification à deux facteurs, limiter les droits de publication, vérifier GitHub et faire une recherche de marque minimale.

## Package.json cible

```json
{
  "name": "@nucleus-ui/react",
  "version": "0.1.0",
  "license": "MIT",
  "type": "module",
  "sideEffects": false,
  "main": "./dist/index.js",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    },
    "./package.json": "./package.json"
  },
  "files": ["dist", "README.md", "LICENSE"],
  "peerDependencies": {
    "react": "^18.3.0 || ^19.0.0",
    "react-dom": "^18.3.0 || ^19.0.0"
  }
}
```

Ce squelette doit être validé par le consumer-test. `main` peut être conservé pour certains outils, mais l’export ESM fait foi. Aucun export CJS en V1 si décision ESM only confirmée.

Entry points secondaires par composant seulement si le tree-shaking du point d’entrée unique est insuffisant. Chaque entry point ajoute types, tests et documentation.

## Build

- Vite library mode, format ESM.
- React et ReactDOM externalisés.
- Déclarations TypeScript générées et inspectées.
- Sourcemaps : décider avant alpha. Elles aident le débogage mais augmentent le tarball et exposent le code source, ce qui est cohérent en open source. Recommandation : sourcemaps incluses, sources propres.
- Aucun CSS dans `dist`.
- Aucun fichier de test, fixture ou documentation interne dans le tarball.
- `sideEffects: false` seulement après preuve qu’aucun module n’a d’effet au chargement.

## Tree-shaking

Prouver avec un consommateur qui importe Button seul, puis Dialog seul. Comparer tailles et contenu. Si tout entre dans le bundle, corriger la structure de modules ou ajouter des entry points.

## Versionnement

Semver strict après 1.0. Avant 1.0, les alphas et bêtas peuvent casser l’API, mais chaque casse est annoncée. Changesets pilote versions et changelog.

Breaking changes après 1.0 : suppression ou renommage de prop, changement de callback, changement de rôle ou de clavier majeur, abandon d’une version React, passage à une dépendance runtime imposée, changement d’exports.

## Release

Procédure cible :

1. PR avec changeset.
2. CI verte, matrice requise selon niveau de release.
3. PR de version générée par Changesets, relue humainement.
4. Build, tarball inspecté, consumer-test sur tarball.
5. Publication npm depuis GitHub Actions avec provenance si disponible et correctement configurée.
6. Tag Git, release GitHub, changelog.
7. Vérification d’installation depuis npm dans un projet propre.
8. Annonce seulement après vérification.

Aucun token npm longue durée si une méthode OIDC/provenance adaptée est disponible au moment de la mise en place. Les droits de publication sont limités et audités.

## README du package

Le README npm doit contenir : installation, exemple minimal, principes headless, compatibilité React, lien documentation, accessibilité et responsabilités, statut de stabilité, licence. Pas de promesse non prouvée, pas de badge de couverture décoratif.

## Licence

MIT, fichier LICENSE inclus, copyright clair. Vérifier que les exemples de documentation et assets n’introduisent pas de licence incompatible. Les polices et icônes de la doc restent hors package.

## Consommateur indépendant

Le consumer-test doit installer le tarball, pas le workspace, avant release. Il vérifie imports, types, SSR si applicable, build Vite et/ou Next.js selon promesse, et un parcours Playwright minimal.

## Support

Avant 1.0 : support best effort, issues GitHub, pas de SLA. Après 1.0 : politique de support de la dernière majeure, correctifs de sécurité, dépréciations annoncées avant suppression.
