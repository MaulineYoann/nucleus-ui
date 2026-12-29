# Décisions et arbitrages

Chaque décision suit le même format : choix recommandé, pourquoi, problème résolu, alternatives, compromis, condition de révision. Décisions validées par Yoann le 29 décembre 2026 : recommandations appliquées, phasage alpha/bêta/1.0 accepté, Select custom limité conservé, ESM only confirmé, zéro dépendance runtime confirmé, licence MIT et contributions ouvertes dès l’alpha. Le nom public Nucleus UI a été choisi le 29 décembre 2026, en remplacement de NOVA UI.

## D1. Turborepo dès le départ

**Recommandation : non, pas au jour 1. pnpm workspaces d’abord, Turborepo quand le cache devient mesurablement utile.**

- Pourquoi : au départ, deux workspaces réels, `packages/react` et `apps/docs`, plus éventuellement un consommateur de test. Les scripts pnpm suffisent.
- Problème résolu : éviter d’ajouter une couche d’orchestration, de cache et de configuration avant d’avoir un problème de temps de build.
- Alternatives : Turborepo immédiat ; Nx, plus lourd et plus opinionné ; scripts shell, vite fragiles.
- Compromis : sans Turborepo, pas de cache distant ni de graphe de tâches fin. Acceptable tant que la CI reste courte.
- Révision : ajouter Turborepo si la CI dépasse environ 8–10 minutes, si un troisième package publiable apparaît, ou si les builds docs/package se répètent inutilement. L’ajout reste facile si les scripts sont déjà nommés proprement (`build`, `test`, `lint`, `typecheck`).

## D2. Build de la bibliothèque : Vite library mode, tsup, tsdown, rolldown-vite

**Recommandation : Vite en library mode pour la V1, avec génération de déclarations TypeScript séparée et vérifiée. Réévaluer tsdown après stabilisation.**

- Pourquoi : Vite est déjà dans la stack, gère ESM, sourcemaps, externalisation des peer dependencies et un écosystème connu.
- Problème résolu : produire un bundle ESM tree-shakable et des `.d.ts` corrects sans inventer un bundler maison.
- Alternatives : tsup, simple mais historiquement centré esbuild et génération de types parfois lente ou fragile sur API complexes ; tsdown, prometteur et orienté librairies, mais plus jeune ; rolldown-vite, rapide, mais encore en transition d’écosystème ; `tsc` seul, excellent pour les types, insuffisant pour bundling et optimisation.
- Compromis : Vite library mode demande de la discipline : `external` pour React, préservation des modules ou entry points par composant, contrôle du bundle. Les déclarations doivent être testées comme un produit, pas supposées.
- Révision : si le build devient lent, si les déclarations sont incorrectes, ou si tsdown prouve une meilleure sortie sur un prototype comparable.

Point critique : le tree-shaking ne se décrète pas. Il se prouve avec un consommateur qui importe un seul composant et un rapport de bundle.

## D3. Documentation : Next.js, Astro ou Storybook

**Recommandation : Next.js pour le site public, Storybook seulement comme atelier interne si le besoin apparaît. Ne pas faire les deux au départ.**

- Pourquoi : la doc est une vitrine produit : pages indexables, navigation, exemples interactifs, identité Modern Product. Next.js sert bien ce rôle et Yoann le maîtrise.
- Problème résolu : documenter, démontrer et vendre la confiance, pas seulement lister des props.
- Alternatives : Astro, plus léger et excellent pour du contenu, mais moins naturel pour de nombreux playgrounds React interactifs ; Storybook, excellent pour développer des composants, faible comme site public de marque et de référencement ; Docusaurus, rapide mais look générique contraire à l’objectif.
- Compromis : Next.js est plus lourd qu’Astro et impose sa discipline App Router, SSR et hydratation. Les exemples interactifs doivent être isolés en composants client.
- Révision : si la doc devient surtout du contenu statique, Astro redevient attractif. Si le développement quotidien exige un atelier de variantes, ajouter Storybook en interne, sans en faire la doc publique.

## D4. Select custom ou natif

**Recommandation : V1 avec Select custom seulement si son périmètre est strictement limité. Sinon, reporter Select après la bêta.**

- Pourquoi : un select custom accessible est l’un des composants les plus durs : listbox APG, typeahead, scroll, positionnement, mobile, formulaires, valeurs, groupes, options désactivées.
- Problème résolu : offrir une API composable et stylable, ce que le `<select>` natif ne permet pas finement.
- Alternatives : wrapper du natif, robuste et accessible mais peu personnalisable ; composant hybride qui rend un natif caché pour les formulaires ; reporter Select et livrer 14 composants solides.
- Compromis : le custom donne le contrôle, mais crée un risque d’accessibilité et de bugs navigateur disproportionné pour une V1 solo.
- Révision : si le prototype Select ne passe pas clavier, lecteur d’écran et formulaires avant la bêta, il sort de la 1.0. Mieux vaut un composant absent qu’un composant faux.

Périmètre V1 imposé si Select reste : sélection simple uniquement, pas de multi-select, pas de recherche intégrée, pas d’options asynchrones, pas de virtualisation.

## D5. Polymorphisme `as`

**Recommandation : `as` limité à Button et, au cas par cas, aux éléments de texte ou d’action simples. Pas de polymorphisme généralisé.**

- Pourquoi : transformer un bouton en lien est un besoin réel. Transformer n’importe quel composant en n’importe quel élément crée des APIs incohérentes et des fautes d’accessibilité.
- Problème résolu : éviter les `<button>` imbriqués dans des `<a>` et les faux boutons en `<div>`.
- Alternatives : `asChild`/Slot, puissant mais explicitement hors V1 ; composants séparés `Button` et `LinkButton` ; aucun polymorphisme.
- Compromis : les types polymorphiques sont complexes, les refs aussi, et React 18/19 n’ont pas exactement la même histoire de ref. Il faut des tests de types.
- Révision : si les types deviennent illisibles ou si les utilisateurs demandent surtout la composition, introduire Slot en V2 avec migration documentée.

Règle dure : `as` ne doit jamais permettre de rendre un contrôle interactif dans un élément non interactif sans rôle, clavier et focus corrects. En pratique, Button n’autorise que `button` et `a` en V1.

## D6. Package unique ou packages par composant

**Recommandation : package unique `@nucleus-ui/react` en V1, avec entry points secondaires si le tree-shaking l’exige.**

- Pourquoi : installation simple, version unique, documentation simple, maintenance solo réaliste.
- Problème résolu : éviter de gérer 15 versions, 15 changelogs et des dépendances croisées dès le départ.
- Alternatives : un package par composant, comme certains design systems matures ; packages par famille, compromis mais complexité immédiate.
- Compromis : un breaking change sur un composant fait monter la majeure du package entier. Le bundle doit être surveillé.
- Révision : si un composant devient très lourd, si des équipes demandent des versions indépendantes, ou si le package dépasse un seuil de taille gênant malgré le tree-shaking.

## D7. ESM only ou dual ESM/CJS

**Recommandation : ESM only, assumé et documenté.**

- Pourquoi : l’écosystème React moderne, Vite, Next.js et les bundlers actuels consomment l’ESM. Le dual package crée des bugs de double instance, de types et de résolution.
- Problème résolu : simplifier build, exports et tests.
- Alternatives : dual ESM/CJS pour compatibilité maximale ; CJS seul, dépassé pour une nouvelle librairie.
- Compromis : certains environnements anciens ou outils de test mal configurés peuvent casser. C’est un choix de positionnement, pas un accident.
- Révision : seulement si des utilisateurs réels, pas hypothétiques, sont bloqués et qu’un build dual testé peut être maintenu.

## D8. Headless, portails et positionnement

**Recommandation : portails pour Dialog, AlertDialog, Popover, Tooltip et Select ; aucun z-index imposé ; positionnement minimal maison en V1, sans promesse de collision parfaite.**

- Pourquoi : les overlays doivent échapper aux `overflow: hidden` et aux contextes d’empilement locaux.
- Problème résolu : rendu prévisible dans des applications réelles.
- Alternatives : pas de portail, plus simple mais fragile ; dépendance de positionnement type Floating UI, robuste mais ajoute une dépendance runtime ; CSS anchor positioning, prometteur mais support et API encore à valider selon navigateurs cibles.
- Compromis : sans moteur de positionnement, Popover, Tooltip et Select doivent limiter leurs promesses : placements simples, flip basique si faisable, pas de gestion parfaite des collisions.
- Révision : si les bugs de position deviennent le premier sujet d’issues, adopter une micro-dépendance éprouvée plutôt que réinventer Floating UI.

Le z-index appartient à l’application. Nucleus UI expose des `data-state` et des classes via `className`, pas une échelle visuelle imposée.

## D9. Zéro dépendance runtime ou micro-dépendances

**Recommandation : zéro dépendance runtime en V1, sauf preuve contraire. React et ReactDOM en peer dependencies.**

- Pourquoi : confiance, taille, audit de sécurité, maintenance.
- Problème résolu : éviter qu’une librairie headless devienne un arbre de dépendances.
- Alternatives : micro-dépendances ciblées pour focus trap, positionnement ou composition de refs ; tout maison, risque de réinventer des cas limites connus.
- Compromis : zéro dépendance oblige à écrire et tester focus trap, scroll lock, dismissal, roving tabindex et positionnement. C’est le cœur du produit, donc acceptable, mais pas gratuit.
- Révision : une dépendance peut entrer si elle est petite, maintenue, auditée, remplace un sous-système risqué et ne change pas l’API publique.

## D10. React 18 et 19 : matrice réelle

**Recommandation : supporter React 18.3+ et React 19.x, prouvé en CI par deux installations de test.**

- Pourquoi : beaucoup d’applications sont encore en 18, les nouvelles partent en 19. Promettre les deux sans les tester serait malhonnête.
- Problème résolu : refs, types JSX, hydratation et comportements de formulaires peuvent différer.
- Alternatives : React 19 seulement, plus simple mais adoption réduite ; React 18 seulement, daté dès la naissance.
- Compromis : la matrice double une partie des tests et impose d’éviter les API uniquement React 19 dans le cœur.
- Révision : abandonner React 18 lors d’une majeure, quand l’usage réel ou la maintenance le justifie, avec annonce claire.

Détail de matrice dans [Tests et qualité](07-tests-qualite.md).

## D11. Changesets

**Recommandation : oui, dès la première alpha publique.**

- Pourquoi : changelog, semver et releases deviennent vite ingérables à la main, même en solo.
- Problème résolu : chaque PR déclare son impact ; la release devient un processus, pas un souvenir.
- Alternatives : release-please, semantic-release, tags manuels. Semantic-release automatise fort mais peut publier trop vite ; manuel simple au début, fragile ensuite.
- Compromis : discipline de changeset sur chaque PR publique. C’est une contrainte utile.
- Révision : si le projet reste mono-package et que Changesets gêne plus qu’il n’aide, un processus manuel documenté peut suffire jusqu’à la 1.0. Mais il faut alors garder le même niveau de changelog.

## D12. Nom Nucleus UI et scope npm — Choisi, scope à sécuriser

**Recommandation : ne pas graver le nom avant vérification organisation npm, GitHub, domaine éventuel et marque.**

- Fait vérifié le 29 décembre 2026 : `@nucleus-ui/react` retourne 404 sur npm ; `nucleus-ui` non scoped existe déjà en 0.0.0.
- Problème : un 404 de package ne réserve rien. L’organisation `@nucleus-ui` peut être prise, inactive ou contestable. Le nom est aussi générique, donc collisions probables.
- Alternatives : nom plus distinctif, scope personnel au début puis migration, nom de code interne Nucleus UI et nom public différent.
- Compromis : changer de nom avant alpha coûte peu. Après adoption, c’est une migration.
- Révision : décision immédiate avant création du repo public et de la doc brandée.

## D13. Quinze composants : V1 réaliste ou phasage

**Recommandation : garder les 15 comme cible 1.0, mais publier en alpha puis bêta. Ne pas appeler « V1 aboutie » la première publication.**

- Pourquoi : Button, Input, Avatar ou Collapsible ne coûtent pas le même prix que Select, Dialog ou Tooltip.
- Problème résolu : avancer sans mentir sur la stabilité.
- Alternatives : réduire à 8 composants excellents ; tout livrer d’un coup et accepter une qualité inégale.
- Compromis : la communication doit être claire : alpha égale API mouvante, bêta égale gel progressif, 1.0 égale promesse semver.
- Révision : si le temps manque, couper Select ou Tooltip de la 1.0 plutôt que baisser le niveau d’accessibilité.

## D14. Documentation avant composants stables

**Recommandation : documentation dès l’alpha, mais pages marquées par statut. Ne pas construire un site parfait pour des API qui bougent.**

- Pourquoi : sans doc, personne ne peut évaluer la librairie. Avec une doc trop finie trop tôt, chaque changement d’API coûte double.
- Problème résolu : feedback réel sans figer prématurément.
- Alternatives : README seul jusqu’à la bêta ; Storybook interne puis site public tardif.
- Compromis : il faut accepter des pages sobres au début, puis investir dans le design Modern Product quand les API se stabilisent.
- Révision : le polish visuel complet arrive en bêta, pas avant les premiers retours d’usage.

## Arbitrages validés par Yoann le 29 décembre 2026

1. Nom Nucleus UI choisi le 29 décembre 2026, en remplacement de NOVA UI. Scope npm à sécuriser avant alpha publique.
2. Phasage alpha, bêta, 1.0 accepté.
3. Select custom limité conservé, avec sortie de la 1.0 si les tests accessibilité et lecteur d’écran échouent.
4. ESM only confirmé.
5. Zéro dépendance runtime confirmé, y compris positionnement maison limité.
6. Licence MIT confirmée et contributions ouvertes dès l’alpha.
