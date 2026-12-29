# Documentation

## Direction artistique Modern Product

La documentation doit ressembler à un produit de bibliothèque professionnelle, pas à un dashboard SaaS générique ni à un template de documentation.

Palette indicative fournie :

- Background : `#F7F8FC`
- Surface : `#FFFFFF`
- Primary : `#5856E8`
- Foreground : `#171923`
- Muted : `#85899A`

Caractéristiques :

- Light mode par défaut, dark mode secondaire.
- Fond légèrement gris bleuté, surfaces blanches, accent indigo.
- Typographie Geist ou Inter, choix à valider selon licence, chargement et rendu.
- Bordures discrètes, ombres légères, arrondis modérés, espacements généreux.
- Animations discrètes, respect de `prefers-reduced-motion`.
- Icônes Lucide dans la documentation uniquement, pas dans le package.

Le muted `#85899A` doit être vérifié en contraste selon taille et fond. S’il échoue pour du texte courant, l’assombrir dans les usages textuels. L’esthétique ne passe pas avant la lisibilité.

## Structure du site

- Header : logo Nucleus UI, Documentation, GitHub, npm, changement de thème.
- Sidebar : Foundations, Components, Hooks, Utilities, Guides.
- Foundations : installation, principes headless, accessibilité, formulaires, styling, SSR, migration.
- Components : une page par composant.
- Hooks et Utilities : seulement ce qui est public et documenté. Ne pas créer des sections vides pour faire sérieux.
- Guides : contribution, release, support de versions, accessibilité partagée.

## Page composant

Chaque page contient :

1. Nom, description courte, statut alpha/bêta/stable.
2. Aperçu interactif.
3. Exemple minimal copiable.
4. Exemples d’usage réels : formulaire, disabled, invalid, contrôlé, non contrôlé selon pertinence.
5. Personnalisation visuelle avec au moins deux styles pour les composants clés, afin de prouver le headless.
6. Code source de l’exemple.
7. Référence API : props, types, valeurs par défaut, callbacks.
8. Accessibilité : pattern, rôles, responsabilités de l’intégrateur.
9. Clavier : touches et effets.
10. Cas d’utilisation et non-usages.
11. Limites connues.

## Playground

Le playground doit permettre de manipuler les props importantes sans devenir un éditeur de code complet en V1. Priorité : exemples vivants, code copiable, états disabled/invalid/open visibles.

Un éditeur de code intégré est un projet dans le projet. À reporter sauf besoin prouvé.

## Exemples stylés

Les styles de documentation sont des exemples, pas le produit. Chaque exemple doit le dire clairement et montrer le CSS ou les classes utilisées. Pour Dialog, Button, Switch, Tabs et Select, prévoir deux présentations visuelles différentes afin de démontrer la liberté de design.

Les exemples doivent respecter contraste, focus visible, cibles tactiles et reduced motion. Une belle démo inaccessible détruit la promesse.

## Contenu et ton

Français clair, direct, sans jargon inutile. L’API reste en anglais. Les pages expliquent les compromis : quand utiliser le natif, quand éviter un composant, ce que Nucleus UI ne fait pas.

Éviter les promesses marketing : « accessible par défaut », « production-ready » sans preuve, « léger » sans chiffres.

## Technique documentation

Next.js App Router, exemples interactifs isolés en composants client, contenu structuré et typé, recherche locale si le volume le justifie. Les pages doivent être rapides, indexables et utilisables au clavier.

La documentation consomme le package par son nom public. Avant release, un build de doc contre le tarball ou une version publiée doit être vérifié.

## Accessibilité de la documentation

- Navigation clavier complète, skip link, titres hiérarchisés.
- Sidebar et sommaire utilisables sans souris.
- Code copiable sans dépendre uniquement d’un bouton icône sans libellé.
- Thème sombre avec contrastes vérifiés.
- Aucune information portée seulement par la couleur.

## Ordre de construction

1. Squelette sobre, installation, principes, premiers composants.
2. Pages composants au rythme des API stabilisées.
3. Polish Modern Product en bêta.
4. Recherche, playground avancé et régression visuelle seulement si l’usage les justifie.
