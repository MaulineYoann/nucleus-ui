# Tests et qualité

## Stratégie

Tester les comportements que les utilisateurs voient : clavier, focus, formulaires, états, callbacks, hydratation, package installé. Les snapshots de DOM sont secondaires et ne doivent pas figer des détails internes.

## Vitest

- Utilitaires purs.
- Hooks internes.
- Machines d’état simples si elles existent.
- Cas limites de valeurs, ids, composition de handlers et refs.
- Tests de types via `tsc` sur fichiers d’exemples, ou outil équivalent, pour les API polymorphiques et génériques.

## React Testing Library

- Rendu par rôle et nom accessible.
- Interactions utilisateur avec `user-event`.
- Contrôlé et non contrôlé.
- Disabled, readOnly, invalid, required.
- Labels, descriptions, erreurs.
- Callbacks et événements natifs.
- Soumission de formulaire quand pertinent en environnement DOM.

RTL ne remplace pas un vrai navigateur pour focus, scroll, positionnement et overlays.

## Playwright

- Parcours clavier complets : Tabs, RadioGroup, Select, Dialog, Popover, Tooltip, Accordion.
- Focus trap et retour de focus.
- Ouverture/fermeture, Échap, clic extérieur.
- Formulaires réels dans l’application consommatrice.
- Responsive pertinent pour overlays et Select.
- Hydratation sans erreurs console sur les exemples critiques.
- Navigateurs : Chromium, Firefox, WebKit selon temps CI. Au minimum Chromium partout, Firefox et WebKit sur les patterns critiques avant release.

## Matrice React 18 et 19

Objectif : prouver, pas déclarer.

Méthode recommandée :

- Le package déclare des peer dependencies compatibles React 18.3+ et 19.x, ReactDOM aligné.
- La CI installe deux environnements de test distincts, par exemple via des dossiers fixtures ou des overrides pnpm contrôlés, chacun avec react/react-dom épinglés.
- Les tests RTL critiques tournent sur les deux versions.
- Le consumer-test est construit et testé au moins une fois par version majeure avant bêta et 1.0.
- Les types sont vérifiés avec les types React correspondants, car les différences de JSX et de refs peuvent casser les consommateurs.

Si la matrice complète est trop lourde à chaque PR, elle tourne au complet sur `main` et avant release, avec un sous-ensemble critique sur PR. Ce compromis doit être écrit, pas découvert.

## Application consommatrice et tarball

Avant chaque release publique :

1. Builder le package.
2. Créer le tarball avec `pnpm pack` ou équivalent.
3. Installer ce tarball dans `apps/consumer-test` hors résolution workspace, ou dans une copie temporaire propre.
4. Lancer typecheck, build et Playwright.
5. Vérifier qu’un import d’un seul composant ne tire pas toute la librairie.

Tester aussi les erreurs d’import : mauvais chemin, types manquants, CSS absent, SSR.

## Tree-shaking et taille

- Rapport de taille du bundle et, si entry points secondaires, taille par composant.
- Seuil d’alerte, pas de fétichisme : une hausse inexpliquée bloque la revue.
- `sideEffects: false` seulement si vrai et prouvé.
- Aucune dépendance runtime cachée dans le bundle sans décision.

## Accessibilité automatisée

Axe sur les exemples de documentation et sur des rendus de composants. Zéro violation critique ou sérieuse non justifiée. Les limites d’axe sont rappelées dans le chapitre accessibilité.

## Régression visuelle

Optionnelle en V1, utile pour la documentation Modern Product, pas pour le package headless. Si ajoutée : captures des pages docs et exemples stylés, seuils tolérants, revue humaine des diffs. Ne pas bloquer une release de comportement pour un pixel de doc.

## Coverage

La couverture sert à repérer les zones non testées, pas à décorer un badge. Cible indicative : logique et composants critiques très couverts, branches d’erreur et clavier incluses. Un composant overlay à 100 % de lignes mais sans test de retour de focus est mal testé.

## Qualité du code

- TypeScript strict.
- ESLint, Prettier, règles hooks.
- Pas de `any` injustifié, pas de `// @ts-ignore` sans issue liée et date de revue.
- Revue obligatoire sur accessibilité, API publique et breaking changes.
- Chaque bug corrigé ajoute un test de non-régression quand c’est raisonnable.

## Vérifications avant release

- Lint, typecheck, tests unitaires, RTL, Playwright critiques.
- Build package et docs.
- Tarball consommateur.
- Matrice React selon niveau de release.
- Changelog et changeset.
- Inspection du contenu du tarball : pas de tests, pas de secrets, pas de fichiers de doc inutiles.
