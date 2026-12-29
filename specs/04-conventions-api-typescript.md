# Conventions API et TypeScript

## Principes

L’API doit être ennuyeuse au bon sens : mêmes noms, mêmes callbacks, mêmes états, mêmes surprises évitées. Un développeur qui a compris Dialog doit deviner Popover.

## Nommage

- Composants en PascalCase, sous-composants attachés : `Dialog.Root`, `Dialog.Trigger`, `Dialog.Content`.
- Props d’état : `open`, `value`, `checked`, `pressed` si pertinent.
- Valeurs par défaut : `defaultOpen`, `defaultValue`, `defaultChecked`.
- Callbacks : `onOpenChange`, `onValueChange`, `onCheckedChange`.
- Événements natifs conservés : `onClick`, `onFocus`, `onBlur`, `onKeyDown`, etc.
- Les props booléennes sont affirmatives : `disabled`, `required`, `invalid`, `readOnly`, `modal`. Éviter les doubles négations.

## Contrôlé et non contrôlé

```tsx
<Switch.Root checked={checked} onCheckedChange={setChecked} />
<Switch.Root defaultChecked />
```

Règles :

- Si la prop contrôlée est fournie, l’appelant possède l’état.
- Le callback reçoit la prochaine valeur, pas seulement l’événement, quand l’état est métier.
- L’événement natif reste disponible quand il existe.
- Changer de mode entre rendus est un mauvais usage. Avertissement de développement si détectable proprement.
- Les composants ne doivent pas avaler un changement contrôlé sans appeler le callback.

## Props natives

Chaque composant étend les attributs HTML pertinents de son élément racine, en retirant les conflits :

```ts
export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  as?: 'button' | 'a'
}
```

La forme exacte du polymorphisme demande des types conditionnels testés. Ne pas promettre toutes les props de tous les éléments.

Les props inconnues ne doivent pas être propagées aveuglément vers le DOM. Les attributs `data-*` et `aria-*` fournis par l’appelant sont transmis quand ils ne contredisent pas l’état interne. Si l’appelant fournit un `aria-expanded` contradictoire, le composant gagne ou avertit en développement ; il ne produit pas un état faux.

## className et style

Tous les éléments rendus acceptent `className` et `style`, sauf raison documentée. Nucleus UI ne fusionne pas de classes utilitaires et ne dépend d’aucun système CSS. Aucune classe interne obligatoire ne doit être nécessaire au fonctionnement.

## Refs

- React 18 : `forwardRef` pour les composants qui rendent un élément DOM.
- React 19 : ref comme prop devient possible, mais le support simultané impose une stratégie compatible.
- Recommandation V1 : `forwardRef` partout où une ref DOM est exposée, types explicites, tests de ref.
- Les refs composées internes ne doivent pas écraser la ref de l’appelant.
- Ne pas exposer de ref vers une structure interne instable. La ref pointe vers l’élément DOM documenté.

## Événements

- Les handlers de l’appelant sont appelés, sauf si le composant doit empêcher le comportement pour des raisons d’accessibilité ou de sécurité.
- Si l’appelant appelle `preventDefault`, le composant respecte ce signal quand le pattern le permet, notamment fermeture d’overlay sur interaction extérieure si une API le prévoit.
- Les callbacks d’état ne remplacent pas les événements natifs utiles.
- Aucun événement synthétique maison sans documentation.

## Data attributes

Exposer quand pertinent :

- `data-state="open" | "closed" | "checked" | "unchecked" | "active" | "inactive"`
- `data-disabled`
- `data-invalid`
- `data-required`
- `data-readonly`
- `data-orientation`
- `data-side` et `data-align` pour overlays positionnés

Ces attributs servent au style et aux animations. Ils ne remplacent pas les attributs ARIA.

## Identifiants, labels, descriptions

- `id` fourni par l’appelant respecté.
- Ids internes générés avec `useId`, nettoyés si utilisés dans des sélecteurs ou relations.
- Les relations `aria-labelledby`, `aria-describedby`, `htmlFor` sont construites quand les sous-composants correspondants existent.
- Un contrôle sans nom accessible est un bug d’usage ou de composant. La doc doit montrer le label dans chaque exemple de formulaire.

## Formulaires

Props communes quand pertinentes : `name`, `value`, `disabled`, `required`, `invalid`, `readOnly`.

- Input, Textarea : participation native.
- Checkbox, Switch, RadioGroup, Select : stratégie explicite, souvent champ natif caché synchronisé, sans créer un second contrôle focusable.
- La soumission doit contenir la valeur attendue.
- Le reset de formulaire doit être testé. Si le custom ne peut pas suivre le reset natif proprement, la limite est documentée et un comportement de resynchronisation est défini.
- `invalid` pose `aria-invalid` et doit être relié à un message d’erreur par l’appelant ou par un sous-composant prévu.

## Disabled, readOnly, invalid, required

- `disabled` : pas d’interaction, pas de soumission quand le natif l’impose, sortie du parcours clavier selon le pattern.
- `readOnly` : focusable et lisible quand le natif le permet, valeur non modifiable. Ne pas confondre avec disabled.
- `invalid` : état d’erreur, pas seulement couleur. Message associé requis dans les exemples.
- `required` : indication programmatique et visuelle à la charge de l’appelant pour le visuel, sémantique portée par le composant quand possible.

## SSR et hydratation

- Aucun accès `window`, `document`, `localStorage` pendant le rendu.
- Les ids sont stables entre serveur et client.
- Les portails rendent de façon prévisible après montage, sans contenu dupliqué.
- Les composants qui dépendent de mesures navigateur doivent avoir un premier rendu sûr.

## Portails et z-index

Les overlays utilisent un portail vers `document.body` par défaut, avec conteneur personnalisable si l’API le justifie. Aucun z-index n’est imposé. La documentation recommande une échelle d’application et montre comment styler `Content`.

## Animations

Nucleus UI expose `data-state` pour permettre les animations CSS de l’appelant. Aucune animation obligatoire. Si un composant reste monté pendant une sortie, ce comportement doit être explicite, testé et compatible avec `prefers-reduced-motion` côté exemples.

En V1, éviter une primitive Presence complexe sauf si Dialog et Popover la demandent réellement. Une animation d’entrée simple via CSS suffit souvent.

## Polymorphisme `as`

Autorisé seulement là où la sémantique reste claire :

- Button : `button` ou `a`.
- Éventuellement Avatar fallback ou éléments non interactifs, si un besoin réel apparaît.

Interdit en V1 :

- Transformer un contrôle en `div`.
- Rendre un lien désactivé comme un bouton, ou l’inverse, sans traiter focus, clavier et état.
- Polymorphisme sur Root de Dialog, Select, Tabs ou autres composants à structure complexe.

Les tests de types doivent vérifier qu’un `Button as="a"` accepte `href` et refuse les props incohérentes, et qu’un Button classique accepte `type="submit"`.

## Types publics

- Exporter les props de chaque composant et sous-composant.
- Éviter les unions géantes illisibles dans les messages d’erreur TypeScript.
- Préférer des types nommés et documentés.
- Aucun `any` public. Les `unknown` sont utilisés quand l’appelant doit affiner.
- Les génériques ne sont introduits que s’ils apportent une sécurité réelle, par exemple valeurs de Select ou RadioGroup, sans rendre l’API hostile.

## Versionnement d’API

Avant 1.0, les changements sont annoncés dans le changelog. Après 1.0, retirer une prop, changer un callback, changer un rôle ARIA ou un comportement clavier majeur est un breaking change.
