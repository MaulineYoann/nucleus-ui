# Cahier des charges fonctionnel

## Périmètre V1 cible

Quinze composants, regroupés par famille :

- Actions : Button.
- Formulaires : Input, Textarea, Checkbox, RadioGroup, Switch, Select.
- Navigation et disclosure : Tabs, Accordion, Collapsible.
- Overlays : Dialog, AlertDialog, Popover, Tooltip.
- Data display : Avatar.

Hors périmètre V1 : menu, combobox, autocomplete, date picker, slider, progress, toast, table, pagination, breadcrumb, navigation menu, context menu, hover card, scroll area, separator décoratif, skeleton visuel. Ces absences sont volontaires : elles évitent de diluer la qualité.

## Exigences fonctionnelles transverses

### Composition

Les composants complexes exposent des sous-composants nommés : `Root`, `Trigger`, `Content`, `Title`, `Description`, `Close`, `Item`, etc. L’utilisateur voit la structure et peut la styler.

### Contrôlé et non contrôlé

Quand un état métier existe, l’API propose le couple valeur/callback et valeur par défaut : `open/defaultOpen/onOpenChange`, `value/defaultValue/onValueChange`, `checked/defaultChecked/onCheckedChange`. Un composant ne doit pas changer de mode pendant sa vie ; un avertissement de développement signale ce mauvais usage si détectable sans bruit.

### Formulaires

Les contrôles de formulaire doivent participer aux formulaires HTML quand c’est pertinent : `name`, `value`, état désactivé, required, invalid, soumission, reset quand le natif le permet. Pour les contrôles custom, un champ natif caché ou une stratégie équivalente doit être spécifiée composant par composant, sans casser l’accessibilité.

### États

Chaque composant expose ses états utiles via props, attributs ARIA natifs ou `data-*`. Les états visuels seuls ne suffisent pas : un état important pour l’utilisateur doit être perceptible par technologie d’assistance quand le pattern l’exige.

### Désactivation

`disabled` empêche l’interaction et retire l’élément du parcours clavier quand le natif le fait. Les éléments désactivés ne doivent pas recevoir le focus par accident via roving tabindex ou overlays.

### Identifiants et relations

Les ids générés doivent être stables pendant l’hydratation, uniques et remplaçables par l’appelant. Labels, descriptions et erreurs doivent pouvoir être reliés sans bricolage.

### Rendu serveur

Les composants doivent pouvoir être rendus côté serveur sans accès à `window` ou `document` pendant le rendu. Les effets navigateur vivent dans des effets ou gestionnaires d’événements. Les portails ne doivent pas provoquer d’erreur d’hydratation.

### Internationalisation

Aucun texte utilisateur imposé dans le package. Les libellés accessibles nécessaires sont fournis par l’appelant ou par des props explicites. La documentation peut être en français ; l’API reste en anglais, convention de l’écosystème React.

## Exigences par famille

### Actions

Button doit gérer action, lien via `as="a"`, type de bouton, disabled, focus et props natives. Pas de variantes visuelles imposées, pas d’état loading intégré en V1 sauf si `aria-busy` et disabled sont documentés comme composition.

### Formulaires

Input et Textarea restent proches du natif. Checkbox, RadioGroup, Switch et Select portent la complexité : état, clavier, formulaires, labels, erreurs.

### Navigation

Tabs, Accordion et Collapsible doivent respecter les patterns APG pertinents, avec activation automatique ou manuelle documentée pour Tabs.

### Overlays

Dialog et AlertDialog gèrent modalité, focus trap, retour de focus, Échap et fermeture. Popover et Tooltip gèrent ouverture, fermeture, positionnement limité et interactions pointeur/clavier sans piéger le focus à tort.

### Data display

Avatar gère image, fallback, texte alternatif et délais d’affichage du fallback sans clignotement agressif.

## Exigences non fonctionnelles

- TypeScript strict, aucun `any` public injustifié.
- ESM only, tree-shaking prouvé.
- Aucun CSS livré dans le package React.
- Zéro dépendance runtime en V1, React/ReactDOM en peer dependencies.
- Compatibilité React 18.3+ et 19.x testée.
- Navigateurs : dernières versions majeures de Chrome, Edge, Firefox et Safari au moment de la release, avec matrice Playwright réaliste.
- Accessibilité cible WCAG 2.2 AA pour les comportements et exemples, avec responsabilités partagées documentées.
- Documentation publique avec exemples interactifs et code copiable.

## Critères d’acceptation globaux

Un composant n’entre pas en bêta si :

- son API n’est pas documentée ;
- son comportement clavier n’est pas testé ;
- son usage en formulaire, quand pertinent, n’est pas démontré ;
- ses états disabled, invalid ou open/closed ne sont pas observables ;
- un exemple stylé accessible n’existe pas dans la doc ;
- ses limites ne sont pas écrites.

## Questions fonctionnelles ouvertes

- Select reste-t-il dans la 1.0 malgré son coût ?
- Tooltip doit-il ouvrir au focus seulement, au survol seulement, ou les deux avec délais configurables ?
- Accordion autorise-t-il plusieurs panneaux ouverts par défaut ou en option ?
- Avatar doit-il gérer un groupe d’avatars en V1 ? Recommandation : non.
