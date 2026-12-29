# Architecture du monorepo

## Structure recommandée

```text
nucleus-ui/
├── apps/
│   ├── docs/                  # Site Next.js public
│   └── consumer-test/         # App externe de vérification du package construit
├── packages/
│   └── react/
│       ├── src/
│       │   ├── components/    # Un dossier par composant public
│       │   ├── hooks/         # Hooks publics seulement s'ils sont documentés
│       │   ├── primitives/    # Briques internes partagées et justifiées
│       │   ├── utils/         # Utilitaires internes sans état React
│       │   ├── types/         # Types publics partagés
│       │   └── index.ts       # Surface publique unique
│       ├── tests/             # Tests transverses, types, package
│       ├── package.json
│       ├── tsconfig.json
│       └── vite.config.ts
├── .github/workflows/
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── eslint.config.js
├── prettier.config.js
└── README.md
```

Turborepo n’est pas inclus au départ. Voir décision D1. Si ajouté plus tard, `turbo.json` décrira `build`, `test`, `lint`, `typecheck` et leurs dépendances, sans changer les scripts des packages.

## Responsabilités

### `packages/react`

Seul package publiable en V1. Il contient le code, les types, les tests de composants et la configuration de build. Il ne contient ni CSS obligatoire, ni exemples de documentation, ni logique de site.

### `apps/docs`

Site Next.js. Il consomme `@nucleus-ui/react` comme un utilisateur, via le workspace en développement et via le tarball en vérification de release. Les styles Modern Product vivent ici, jamais dans le package.

### `apps/consumer-test`

Petite application indépendante qui installe le package construit, idéalement depuis un tarball `pnpm pack`, puis rend chaque composant. Elle sert aux tests Playwright, au tree-shaking et à la preuve que la librairie ne dépend pas du monorepo.

### `primitives`

Briques internes partagées : portail, présence/animation de sortie si justifiée, dismissal, focus scope, roving tabindex, scroll lock, composition de refs, ids. Une primitive n’entre ici que lorsqu’au moins deux composants en ont besoin ou qu’un composant complexe doit isoler un sous-système testable.

### `hooks`

Hooks internes par défaut. Un hook devient public seulement s’il est documenté, testé et utile hors des composants. En V1, prudence : peu ou pas de hooks publics.

### `utils`

Fonctions pures : fusion de handlers, composition de refs si classée ici, détection d’environnement, helpers d’événements. Aucun état global, aucun accès DOM au chargement du module.

### `types`

Types publics partagés et helpers de types. Les types propres à un composant vivent près du composant puis sont réexportés si publics.

## Organisation d’un composant

```text
components/dialog/
├── Dialog.tsx
├── Dialog.test.tsx
├── Dialog.types.ts        # seulement si le fichier principal devient illisible
└── index.ts               # export interne contrôlé
```

Pas de fichier `utils.ts` fourre-tout par composant. Si un helper n’est utilisé qu’ici, il reste local et nommé précisément.

## Exports publics

Surface principale :

```ts
export { Button } from './components/button'
export type { ButtonProps } from './components/button'
```

Règles :

- `src/index.ts` est la seule porte publique principale.
- Aucun export d’implémentation interne, de primitive non documentée ou de helper accidentel.
- Les types publics sont exportés avec `export type`.
- Des entry points secondaires par composant peuvent être ajoutés si le tree-shaking l’exige, par exemple `@nucleus-ui/react/button`. Ils doivent alors être testés comme des produits.
- Tout nouvel export public exige documentation, test et changeset.

## Règles d’import

- Un composant peut importer `primitives`, `utils`, `types` et ses propres fichiers.
- Un composant ne doit pas importer un autre composant public sauf composition documentée et justifiée. AlertDialog peut réutiliser des primitives de Dialog, pas dépendre de son API publique complète.
- `primitives` n’importe pas `components`.
- `utils` n’importe ni React ni composants.
- `apps/docs` importe le package par son nom public, jamais par chemin relatif vers `src`.
- Les imports profonds vers les internes sont interdits par lint ou revue.

## Prévention des cycles

- Graphe orienté : `utils` → `primitives` → `components` → `index`.
- Vérification par outil d’analyse de cycles en CI si le graphe grossit, ou au minimum revue des imports croisés.
- Les contextes partagés vivent dans la primitive ou le composant propriétaire, pas dans un fichier global qui importe tout.

## Dépendances internes

pnpm workspaces relie docs et consumer-test au package. En développement, l’alias workspace accélère le travail. Avant release, le consumer-test doit aussi passer avec le tarball packé, car le workspace masque les erreurs d’exports, de fichiers manquants et de types.

## Configuration TypeScript

`tsconfig.base.json` impose strict, `noUncheckedIndexedAccess` si supportable, `exactOptionalPropertyTypes` à évaluer car il peut rendre les props publiques pénibles, `verbatimModuleSyntax`, `isolatedModules`, résolution moderne. Le package React a sa propre configuration de build et de déclarations.

Attention : la version TypeScript constatée le 29 décembre 2026 est 7.1.2. Une majeure récente doit être validée avec Vite, Vitest, Next.js et les plugins avant adoption. Le dossier recommande de pinner une version testée, pas de courir après `latest`.

## Lint et format

ESLint plat, règles React Hooks, accessibilité JSX quand pertinente, imports, interdiction de `any` non justifié. Prettier pour le format. Le lint ne remplace ni les tests ni la revue d’accessibilité.

## Ce qu’il ne faut pas créer trop tôt

- Package `core` séparé sans consommateur non React.
- Package `themes` alors que le produit est headless.
- Générateur de composants avant d’avoir trois composants stables.
- Abstraction `createComponent` qui cache les différences réelles entre contrôles.
