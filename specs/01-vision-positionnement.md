# Vision et positionnement

## Vision

Nucleus UI fournit les comportements d’interface que les développeurs refont mal sous pression : focus, clavier, états, overlays, formulaires, sémantique et API composables. Le design reste au produit qui l’utilise.

La promesse n’est pas « de beaux composants ». La promesse est : **branche ton design, garde un comportement correct**.

## Utilisateurs cibles

- Développeurs React qui ont déjà un design system visuel ou une charte à respecter.
- Équipes produit qui veulent des primitives accessibles sans adopter un framework CSS.
- Agences et freelances qui livrent des interfaces différentes avec les mêmes comportements fiables.
- Développeurs qui veulent comprendre le code plutôt que subir une boîte noire.

Non-cibles V1 :

- Utilisateurs cherchant un kit visuel prêt à l’emploi.
- Applications sans React.
- Besoins avancés de data grid, charts, éditeur riche, drag and drop, calendrier complexe ou virtualisation.

## Positionnement

| Axe | Nucleus UI | Ce que ce n’est pas |
|---|---|---|
| Style | Headless, aucun CSS imposé | Thème, tokens obligatoires, Tailwind requis |
| API | Composable, explicite, type-safe | Props géantes qui cachent la structure |
| Accessibilité | Comportement et sémantique intégrés | Attributs ARIA décoratifs |
| Périmètre | 15 composants fondamentaux en 1.0 | Catalogue exhaustif dès le départ |
| Distribution | npm, ESM, MIT | Copier-coller non versionné |
| Maintenance | Petite surface, tests de comportement | Dépendances empilées |

## Différenciation honnête

Le marché a déjà des primitives excellentes. Nucleus UI ne doit pas prétendre inventer le headless. Sa valeur peut venir de :

- une API très lisible en français dans la documentation, avec exemples sobres ;
- des fiches d’accessibilité et de clavier exemplaires ;
- des exemples de styles multiples prouvant la liberté visuelle ;
- une maintenance transparente, un changelog propre, des décisions documentées ;
- une intégration pensée pour les formulaires réels, pas seulement les démos.

Si ces points ne sont pas tenus, Nucleus UI devient un clone de plus. Le projet doit donc investir autant dans la preuve, tests et doc, que dans les composants.

## Principes produit

1. **Le natif d’abord.** Un vrai `<button>`, un vrai `<input>`, un vrai `<label>` valent mieux qu’une imitation ARIA.
2. **L’état est visible.** `data-state`, `data-disabled`, `aria-*` cohérents, callbacks prévisibles.
3. **Le contrôle appartient à l’appelant quand il le demande.** Contrôlé et non contrôlé doivent produire le même comportement observable.
4. **Aucune magie visuelle.** Pas de z-index imposé, pas d’animation obligatoire, pas de portail invisible sans documentation.
5. **Petite API, cas limites assumés.** Mieux vaut refuser un cas que le gérer à moitié.
6. **La doc montre le style, le package ne l’impose pas.**

## Critères de succès

Alpha :

- Installation dans un projet externe réel sans monorepo.
- Au moins les composants simples utilisables avec clavier et formulaires.
- Retours d’au moins quelques développeurs hors cercle proche, si possible.

Bêta :

- Les 15 composants présents ou périmètre réduit explicitement.
- API gelée sauf corrections.
- Tests React 18 et 19 verts.
- Documentation complète par composant.

1.0 :

- Promesse semver tenue.
- Accessibilité testée automatiquement et manuellement sur les patterns critiques.
- Changelog, migration et support de versions clairs.
- Aucun composant connu comme « presque accessible ».

## Risque de positionnement

Le plus gros risque n’est pas technique : c’est de construire une librairie générique sans raison d’exister. Chaque composant doit donc répondre à une question simple : qu’est-ce que Nucleus UI fait mieux, plus clairement ou plus honnêtement que l’alternative évidente, y compris le HTML natif ?
