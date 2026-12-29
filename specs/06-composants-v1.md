# Composants V1 — fiches de spécification

Ordre de développement recommandé : Button, Input, Textarea, Avatar, Collapsible, Checkbox, Switch, RadioGroup, Accordion, Tabs, Tooltip, Popover, Dialog, AlertDialog, Select. Cet ordre va du natif simple vers les overlays et le composant le plus risqué.

Complexité indicative : faible, moyenne, élevée, très élevée. Elle estime le risque comportemental, pas le nombre de lignes.

---

## 1. Button — complexité faible

**Objectif.** Déclencher une action ou naviguer, avec sémantique correcte.

**Usages.** Soumission, action primaire/secondaire stylée par l’appelant, lien d’action via `as="a"`.  
**Non-usages.** Onglet, interrupteur, élément décoratif cliquable en `div`.

**API proposée.**

```tsx
<Button type="submit" disabled={pending}>Enregistrer</Button>
<Button as="a" href="/docs">Documentation</Button>
```

Props : props natives du bouton ou du lien selon `as`, `className`, `style`, ref vers l’élément rendu. Pas de variantes visuelles imposées. Pas de prop `loading` en V1 ; documenter composition avec `disabled` et `aria-busy` si l’appelant veut un état d’attente.

**Sous-composants.** Aucun.

**Événements.** `onClick` natif. Un bouton disabled ne déclenche pas l’action. Un lien désactivé n’est pas un vrai état natif : si `as="a"` et disabled demandé, soit refuser/documenter, soit retirer `href`, poser `aria-disabled="true"`, `tabIndex={-1}` et empêcher le clic. Cette décision doit être testée, pas improvisée.

**États.** Disabled, focus, active via CSS de l’appelant. `data-disabled` quand pertinent.

**Contrôlé/non contrôlé.** Sans objet.

**Clavier.** Entrée et Espace natifs pour bouton. Entrée pour lien. Ne pas ajouter de gestion clavier maison.

**Focus.** Focusable sauf disabled natif. Style de focus à l’appelant, exemple accessible dans la doc.

**ARIA/native.** Vrai `<button>` ou vrai `<a>`. Aucun rôle ajouté.

**Cas limites.** `type` par défaut : décider explicitement, recommandation `type="button"` pour éviter les soumissions accidentelles, documenter la différence avec le HTML natif. Bouton dans un formulaire, lien externe, contenu icône seule exigeant un nom accessible fourni par l’appelant.

**Tests.** RTL rôle button/link, clic, disabled, submit, ref, props natives, types `as`. Playwright : clavier Entrée/Espace, focus visible dans l’exemple. Axe sur exemples.

---

## 2. Input — complexité faible à moyenne

**Objectif.** Champ texte natif enrichi d’une API cohérente, sans réinventer le navigateur.

**Usages.** Texte, email, mot de passe, recherche, nombre si le natif convient, avec label et erreur.  
**Non-usages.** Éditeur riche, date picker custom, masque de saisie complexe en V1.

**API proposée.**

```tsx
<label htmlFor="email">Email</label>
<Input id="email" name="email" type="email" required invalid={hasError} aria-describedby="email-error" />
```

Props : attributs natifs de `<input>`, `invalid`, `className`, `style`, ref. `value/defaultValue/onChange` natifs. Ne pas créer `onValueChange` si cela casse l’habitude des formulaires React ; ou, si créé, le documenter comme sucre optionnel sans remplacer `onChange`. Recommandation V1 : rester natif.

**Sous-composants.** Aucun en V1. Un futur `Field` pourra gérer label/description/erreur, mais ne pas l’imposer ici.

**Événements.** Natifs : `onChange`, `onInput`, `onFocus`, `onBlur`, validation native si utilisée.

**États.** Disabled, readOnly, required, invalid. `data-invalid`, `data-disabled`, `data-readonly`, `data-required`.

**Contrôlé/non contrôlé.** `value` ou `defaultValue`, comme React natif.

**Clavier.** Natif. Aucune interception.

**Focus.** Natif. Ne pas déplacer le focus lors de l’apparition d’une erreur sauf stratégie de formulaire de l’application.

**ARIA/native.** `aria-invalid` quand `invalid`, relations label/description/erreur par ids. Ne pas mettre de placeholder en remplacement de label dans les exemples.

**Cas limites.** Autocomplete, types mobiles, `inputMode`, valeur contrôlée undefined, reset de formulaire, readOnly focusable, disabled non soumis.

**Tests.** RTL label, saisie, contrôlé/non contrôlé, invalid, required, disabled, readOnly, soumission. Playwright : clavier, autofill non testable finement, focus. Axe exemples.

---

## 3. Textarea — complexité faible

**Objectif.** Texte multiligne natif avec API cohérente.

**Usages.** Message, description, commentaire.  
**Non-usages.** Éditeur riche, auto-resize imposé en V1. L’auto-resize peut être un exemple ou une option future, pas un comportement surprise.

**API proposée.**

```tsx
<label htmlFor="message">Message</label>
<Textarea id="message" name="message" rows={5} invalid={hasError} />
```

Props : attributs natifs de `<textarea>`, `invalid`, `className`, `style`, ref.

**Sous-composants.** Aucun.

**Événements, états, contrôlé/non contrôlé, clavier, focus, ARIA.** Même logique qu’Input. `aria-invalid`, label et description reliés.

**Cas limites.** `rows`, redimensionnement utilisateur, longueur maximale, reset, readOnly, contenu long, direction du texte.

**Tests.** RTL saisie, label, invalid, disabled, readOnly, contrôlé/non contrôlé, soumission. Playwright focus et saisie clavier. Axe exemples.

---

## 4. Checkbox — complexité moyenne

**Objectif.** Choix binaire ou indéterminé, utilisable en formulaire.

**Usages.** Accepter, sélectionner une option indépendante, état partiel d’un groupe.  
**Non-usages.** Interrupteur d’activation immédiate : utiliser Switch. Choix exclusif : RadioGroup.

**API proposée.**

```tsx
<Checkbox.Root checked={checked} onCheckedChange={setChecked} name="terms" value="accepted" required>
  <Checkbox.Indicator />
</Checkbox.Root>
<label htmlFor="terms">J’accepte les conditions</label>
```

Forme exacte du label à stabiliser : id explicite recommandé dans les exemples. Props : `checked`, `defaultChecked`, `onCheckedChange`, `disabled`, `required`, `invalid`, `name`, `value`, `className`, `style`, ref. État indéterminé : `checked="indeterminate"` ou prop séparée ; recommandation union `'indeterminate' | boolean` documentée, car elle rend l’état explicite.

**Sous-composants.** `Root`, `Indicator`. L’indicateur est décoratif et ne doit pas créer un second nom accessible.

**Événements.** `onCheckedChange(checked)`, clic natif si élément bouton ou input selon implémentation. Décision technique : préférer un vrai `<input type="checkbox">` stylable si le design headless le permet ; sinon bouton `role="checkbox"` avec champ caché de formulaire. Le natif gagne si l’API reste composable.

**États.** Checked, unchecked, indeterminate, disabled, invalid, required. `data-state`, `data-disabled`.

**Contrôlé/non contrôlé.** Oui.

**Clavier.** Espace pour basculer. Entrée ne doit pas basculer une checkbox native ; respecter le natif ou le pattern choisi.

**Focus.** Focusable sauf disabled. Le label cliquable doit activer le contrôle quand l’association est correcte.

**ARIA/native.** État coché/indéterminé perceptible. `aria-invalid`, `aria-required` seulement si le natif ne porte pas l’information.

**Cas limites.** Indéterminé soumis ou non, valeur de formulaire, reset, required non coché, label absent, clic sur indicateur, disabled coché.

**Tests.** RTL rôle checkbox, état, Espace, clic label, contrôlé/non contrôlé, formulaire, required, invalid. Playwright clavier et focus. Axe et lecteur d’écran sur indéterminé.

---

## 5. RadioGroup — complexité élevée

**Objectif.** Choix unique parmi plusieurs options, avec navigation clavier APG.

**Usages.** Plan, mode de livraison, préférence exclusive.  
**Non-usages.** Navigation par onglets, sélection multiple, menu d’actions.

**API proposée.**

```tsx
<RadioGroup.Root value={value} onValueChange={setValue} name="plan" required>
  <RadioGroup.Item value="free" id="plan-free">
    <RadioGroup.Indicator />
  </RadioGroup.Item>
  <label htmlFor="plan-free">Gratuit</label>
</RadioGroup.Root>
```

Props Root : `value`, `defaultValue`, `onValueChange`, `name`, `disabled`, `required`, `invalid`, `orientation`, `loop` si justifié. Props Item : `value`, `disabled`, `id`, props natives pertinentes, ref.

**Sous-composants.** `Root`, `Item`, `Indicator`.

**Événements.** `onValueChange(value)`, focus et clic sur item.

**États.** Sélectionné, non sélectionné, disabled global ou par item, invalid, required. `data-state="checked" | "unchecked"`.

**Contrôlé/non contrôlé.** Oui au niveau Root.

**Clavier.** Flèches pour déplacer et sélectionner selon APG, Home/End si retenu, Tab entre dans le groupe sur l’item sélectionné ou le premier focusable. Roving tabindex obligatoire si implémentation custom. Si vrais inputs radio natifs groupés par `name`, profiter du comportement navigateur et le vérifier.

**Focus.** Un seul arrêt Tab pour le groupe quand le pattern l’exige. Item disabled sauté. Aucune perte de focus si l’item sélectionné devient disabled.

**ARIA/native.** Groupe nommé par label ou `aria-labelledby`, idéalement fieldset/legend dans les exemples. Rôle radio et état coché, natifs si possible.

**Cas limites.** Aucune valeur initiale, valeur invalide, item disabled sélectionné, orientation horizontale/verticale, reset formulaire, required.

**Tests.** RTL rôles radio, flèches, sélection, contrôlé/non contrôlé, disabled, formulaire. Playwright vrai clavier et focus. Lecteur d’écran : nom du groupe, position si annoncée par le navigateur.

---

## 6. Switch — complexité moyenne

**Objectif.** Activer ou désactiver un réglage avec effet immédiat.

**Usages.** Notifications, mode sombre d’application, option activée/désactivée.  
**Non-usages.** Consentement de formulaire à soumettre plus tard : Checkbox. Choix entre deux libellés métier : RadioGroup ou Select.

**API proposée.**

```tsx
<Switch.Root checked={enabled} onCheckedChange={setEnabled} name="notifications">
  <Switch.Thumb />
</Switch.Root>
```

Props : `checked`, `defaultChecked`, `onCheckedChange`, `disabled`, `required` seulement si sens métier, `invalid` rare, `name`, `value`, ref.

**Sous-composants.** `Root`, `Thumb` décoratif.

**Événements.** `onCheckedChange`, clic, Espace selon implémentation.

**États.** On/off, disabled. `data-state="checked" | "unchecked"`.

**Contrôlé/non contrôlé.** Oui.

**Clavier.** Espace bascule. Entrée selon élément choisi ; documenter et tester. Ne pas créer un comportement différent de Checkbox sans raison.

**Focus.** Focusable sauf disabled, label associé cliquable si structure le permet.

**ARIA/native.** Rôle switch et état coché si custom, ou input checkbox avec rôle switch seulement si le pattern est maîtrisé. Nom accessible obligatoire.

**Cas limites.** Effet immédiat qui échoue côté serveur : l’appelant contrôle l’état et peut revenir en arrière. Formulaire : valeur soumise seulement si `name` fourni. Disabled activé.

**Tests.** RTL rôle switch, état, Espace, clic label, contrôlé/non contrôlé, disabled, formulaire si name. Playwright clavier. Lecteur d’écran état on/off.

---

## 7. Select — complexité très élevée

**Objectif.** Choisir une valeur dans une liste, avec API composable et style libre.

**Usages.** Choix simple parmi options connues, quand le natif ne permet pas le design voulu.  
**Non-usages V1.** Multi-select, recherche, autocomplete, options asynchrones, virtualisation, création d’option, groupes complexes si non testés. Pour beaucoup de cas, le `<select>` natif reste meilleur, surtout mobile. La doc doit le dire.

**API proposée.**

```tsx
<Select.Root value={value} onValueChange={setValue} name="framework" required>
  <Select.Trigger aria-label="Framework">
    <Select.Value placeholder="Choisir" />
    <Select.Icon />
  </Select.Trigger>
  <Select.Portal>
    <Select.Content>
      <Select.Viewport>
        <Select.Item value="react"><Select.ItemText>React</Select.ItemText></Select.Item>
        <Select.Item value="vue" disabled><Select.ItemText>Vue</Select.ItemText></Select.Item>
      </Select.Viewport>
    </Select.Content>
  </Select.Portal>
</Select.Root>
```

Props Root : `value`, `defaultValue`, `onValueChange`, `open`, `defaultOpen`, `onOpenChange`, `disabled`, `required`, `invalid`, `name`. Props Item : `value`, `disabled`, `textValue` si le texte visible ne suffit pas au typeahead.

**Sous-composants.** `Root`, `Trigger`, `Value`, `Icon`, `Portal`, `Content`, `Viewport`, `Item`, `ItemText`, `ItemIndicator`, éventuellement `Group`, `Label`, `Separator` seulement si testés.

**Événements.** `onValueChange`, `onOpenChange`, focus/blur du trigger, sélection clavier et pointeur.

**États.** Ouvert/fermé, valeur sélectionnée, item actif, item disabled, invalid, required. `data-state`, `data-placeholder` si pertinent.

**Contrôlé/non contrôlé.** Valeur et ouverture contrôlables séparément.

**Clavier.** Pattern listbox APG : Entrée/Espace/Flèche bas ouvre, flèches naviguent, Home/End, PageUp/PageDown si retenu, Échap annule et rend le focus, Tab ferme selon pattern, typeahead par premières lettres. La sélection au survol ne doit pas piéger le clavier.

**Focus.** Retour au trigger après sélection ou annulation. Item actif visible et scrollé. Aucun focus perdu quand la liste se ferme ou quand l’option sélectionnée disparaît.

**ARIA/native.** Trigger avec état expanded, relations vers listbox, option selected/disabled, nom accessible. Champ caché de formulaire synchronisé pour `name`, required et soumission, sans double contrôle focusable.

**Positionnement.** Portail, placement sous ou au-dessus du trigger, largeur alignée si l’appelant le demande via CSS variables exposées. Pas de promesse de collision parfaite en V1 sans moteur de positionnement.

**Cas limites.** Placeholder, valeur absente des options, options dynamiques, longues listes, scroll page, zoom, mobile tactile, reset formulaire, required sans valeur, item disabled sélectionné par code, SSR.

**Tests.** RTL rôles combobox/listbox/option selon pattern final, ouverture, sélection, typeahead, disabled, formulaire. Playwright clavier complet, focus, scroll, clic extérieur, mobile viewport. Lecteur d’écran obligatoire avant bêta. Si ces tests ne sont pas verts, Select sort de la 1.0.

---

## 8. Tabs — complexité élevée

**Objectif.** Basculer entre panneaux liés, avec pattern APG.

**Usages.** Sections d’un même contexte, paramètres, vues alternatives.  
**Non-usages.** Navigation principale de site, étapes de formulaire séquentielles, accordéon déguisé.

**API proposée.**

```tsx
<Tabs.Root value={tab} onValueChange={setTab} orientation="horizontal">
  <Tabs.List aria-label="Paramètres">
    <Tabs.Trigger value="profile">Profil</Tabs.Trigger>
    <Tabs.Trigger value="security">Sécurité</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="profile">…</Tabs.Content>
  <Tabs.Content value="security">…</Tabs.Content>
</Tabs.Root>
```

Props Root : `value`, `defaultValue`, `onValueChange`, `orientation`, `activationMode="automatic" | "manual"`. Trigger : `value`, `disabled`. Content : `value`, `forceMount` seulement si besoin documenté.

**Sous-composants.** `Root`, `List`, `Trigger`, `Content`.

**Événements.** `onValueChange`, focus et clic trigger.

**États.** Actif/inactif, disabled, orientation. `data-state="active" | "inactive"`.

**Contrôlé/non contrôlé.** Oui.

**Clavier.** Flèches selon orientation, Home/End, Tab vers panneau ou élément suivant selon APG, activation automatique ou manuelle. En manuel, Entrée/Espace active l’onglet focalisé.

**Focus.** Roving tabindex sur les triggers. Panneau focusable seulement si le pattern et le contenu le justifient. Trigger disabled sauté.

**ARIA/native.** Rôles tablist, tab, tabpanel, `aria-selected`, `aria-controls`, `aria-labelledby`, orientation.

**Cas limites.** Aucun onglet actif, valeur invalide, onglet actif disabled, contenu lourd monté/démonté, `forceMount` et contenu caché accessible, RTL.

**Tests.** RTL rôles, flèches, activation modes, disabled, contrôlé/non contrôlé. Playwright clavier et focus. Lecteur d’écran sélection et panneau.

---

## 9. Accordion — complexité moyenne à élevée

**Objectif.** Révéler des sections empilées, une ou plusieurs ouvertes.

**Usages.** FAQ, réglages groupés, détails secondaires.  
**Non-usages.** Navigation, onglets, contenu essentiel caché sans raison.

**API proposée.**

```tsx
<Accordion.Root type="single" collapsible value={value} onValueChange={setValue}>
  <Accordion.Item value="shipping">
    <Accordion.Header>
      <Accordion.Trigger>Livraison</Accordion.Trigger>
    </Accordion.Header>
    <Accordion.Content>…</Accordion.Content>
  </Accordion.Item>
</Accordion.Root>
```

Props Root : `type="single" | "multiple"`, `value`, `defaultValue`, `onValueChange`, `collapsible` pour single, `disabled`. Item : `value`, `disabled`.

**Sous-composants.** `Root`, `Item`, `Header`, `Trigger`, `Content`.

**Événements.** `onValueChange`, clic et clavier trigger.

**États.** Ouvert/fermé par item, disabled. `data-state`.

**Contrôlé/non contrôlé.** Oui, valeur string en single, string[] en multiple. Types discriminés pour éviter les mélanges.

**Clavier.** Entrée/Espace bascule via bouton natif. Flèches haut/bas, Home/End entre triggers si pattern retenu et documenté.

**Focus.** Trigger focusable sauf disabled. Le contenu ouvert suit l’ordre DOM. Fermeture ne doit pas perdre le focus.

**ARIA/native.** Trigger bouton dans un titre de niveau choisi par l’appelant ou prop documentée, `aria-expanded`, `aria-controls`, région ou panneau relié quand pertinent.

**Cas limites.** Single non collapsible, multiple vide, item disabled ouvert, animation de hauteur côté appelant, contenu focusable dans panneau fermé devant être inaccessible.

**Tests.** RTL expanded, single/multiple, collapsible, disabled, clavier. Playwright focus et contenu fermé non focusable. Axe exemples.

---

## 10. Collapsible — complexité faible à moyenne

**Objectif.** Afficher ou masquer un bloc lié à un déclencheur.

**Usages.** Détails, filtres avancés, aide contextuelle.  
**Non-usages.** Menu, popover, accordéon complet, dialogue.

**API proposée.**

```tsx
<Collapsible.Root open={open} onOpenChange={setOpen}>
  <Collapsible.Trigger>Afficher les détails</Collapsible.Trigger>
  <Collapsible.Content>…</Collapsible.Content>
</Collapsible.Root>
```

Props : `open`, `defaultOpen`, `onOpenChange`, `disabled`.

**Sous-composants.** `Root`, `Trigger`, `Content`.

**Événements.** `onOpenChange`, clic trigger.

**États.** Ouvert/fermé, disabled. `data-state`.

**Contrôlé/non contrôlé.** Oui.

**Clavier.** Entrée/Espace natifs du bouton trigger.

**Focus.** Reste sur trigger après bascule. Contenu fermé non focusable et non lu comme visible.

**ARIA/native.** `aria-expanded`, `aria-controls`, id du contenu.

**Cas limites.** Contenu monté mais caché, animation, disabled ouvert, trigger personnalisé sans perdre sémantique bouton.

**Tests.** RTL expanded, bascule, contrôlé/non contrôlé, disabled, contenu fermé inaccessible. Playwright clavier.

---

## 11. Dialog — complexité très élevée

**Objectif.** Fenêtre modale ou non modale pour une tâche focalisée.

**Usages.** Formulaire court, confirmation non destructive, détail bloquant.  
**Non-usages.** Page entière déguisée, toast, menu, alerte destructive relevant d’AlertDialog.

**API proposée.**

```tsx
<Dialog.Root open={open} onOpenChange={setOpen}>
  <Dialog.Trigger>Ouvrir</Dialog.Trigger>
  <Dialog.Portal>
    <Dialog.Overlay />
    <Dialog.Content>
      <Dialog.Title>Modifier le profil</Dialog.Title>
      <Dialog.Description>Les changements sont enregistrés à la validation.</Dialog.Description>
      <Dialog.Close>Fermer</Dialog.Close>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
```

Props Root : `open`, `defaultOpen`, `onOpenChange`, `modal` défaut vrai. Content : handlers d’interaction extérieure et Échap si API retenue, `onOpenAutoFocus`, `onCloseAutoFocus` seulement si nécessaires et documentés.

**Sous-composants.** `Root`, `Trigger`, `Portal`, `Overlay`, `Content`, `Title`, `Description`, `Close`.

**Événements.** `onOpenChange`, fermeture par Échap, overlay, Close, soumission contrôlée par l’appelant.

**États.** Ouvert/fermé, modal/non modal. `data-state`.

**Contrôlé/non contrôlé.** Oui.

**Clavier.** Échap ferme, Tab cycle dans le dialogue modal, Shift+Tab inverse. Non modal : pas de trap abusif.

**Focus.** Focus initial sur premier élément logique ou contenu selon cas, trap modal, retour au trigger, repli si trigger disparu. Arrière-plan inerte pour modal quand possible sans casser les lecteurs d’écran.

**ARIA/native.** Rôle dialog, `aria-modal` si modal, titre relié, description reliée. Titre requis ou avertissement développement. Évaluer `<dialog>` natif : showModal apporte trap et Échap, mais portail, animation, contrôle React et styles peuvent compliquer. Décision à prototyper avant implémentation définitive.

**Cas limites.** Dialogues imbriqués, scroll lock, contenu plus grand que viewport, fermeture pendant soumission, trigger démonté, SSR, focus dans iframe ou éditeur, mobile clavier virtuel.

**Tests.** RTL ouverture/fermeture, titre/description, Échap. Playwright trap, retour focus, clic overlay, scroll, imbriqué si supporté. Lecteur d’écran obligatoire.

---

## 12. AlertDialog — complexité élevée

**Objectif.** Confirmation importante ou destructive exigeant une décision explicite.

**Usages.** Supprimer, annuler une action irréversible, confirmer un risque.  
**Non-usages.** Information simple, formulaire, notification non bloquante.

**API proposée.**

```tsx
<AlertDialog.Root open={open} onOpenChange={setOpen}>
  <AlertDialog.Trigger>Supprimer</AlertDialog.Trigger>
  <AlertDialog.Portal>
    <AlertDialog.Overlay />
    <AlertDialog.Content>
      <AlertDialog.Title>Supprimer ce projet ?</AlertDialog.Title>
      <AlertDialog.Description>Cette action est irréversible.</AlertDialog.Description>
      <AlertDialog.Cancel>Annuler</AlertDialog.Cancel>
      <AlertDialog.Action onClick={remove}>Supprimer</AlertDialog.Action>
    </AlertDialog.Content>
  </AlertDialog.Portal>
</AlertDialog.Root>
```

**Sous-composants.** `Root`, `Trigger`, `Portal`, `Overlay`, `Content`, `Title`, `Description`, `Cancel`, `Action`.

**Événements.** `onOpenChange`, clic Cancel/Action. Action peut empêcher la fermeture si l’opération échoue, via contrôle externe.

**États.** Ouvert/fermé. Toujours modal en V1.

**Contrôlé/non contrôlé.** Oui.

**Clavier.** Échap équivaut à annuler, pas à confirmer. Tab piégé. Entrée sur bouton focalisé seulement.

**Focus.** Focus initial prudent : Cancel ou contenu selon risque, jamais Action destructive par défaut sans justification. Retour au trigger.

**ARIA/native.** Rôle alertdialog, titre et description requis, modal. Le texte doit dire la conséquence, pas seulement « Êtes-vous sûr ? ».

**Cas limites.** Action asynchrone, double clic, fermeture pendant suppression, erreur après confirmation, trigger disparu.

**Tests.** RTL rôles, Échap annule, Cancel/Action. Playwright focus initial et trap. Lecteur d’écran annonce titre/description.

---

## 13. Popover — complexité élevée

**Objectif.** Panneau non modal ancré à un déclencheur, pouvant contenir de l’interactif.

**Usages.** Filtres, aide riche, mini formulaire, options contextuelles.  
**Non-usages.** Menu d’actions complet, tooltip, dialogue modal, select.

**API proposée.**

```tsx
<Popover.Root open={open} onOpenChange={setOpen}>
  <Popover.Trigger>Filtres</Popover.Trigger>
  <Popover.Portal>
    <Popover.Content side="bottom" align="start">
      …
      <Popover.Close>Fermer</Popover.Close>
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>
```

Props : `open`, `defaultOpen`, `onOpenChange`, `modal` seulement si justifié, sinon non modal V1. Content : `side`, `align`, `sideOffset`, handlers dismissal si retenus.

**Sous-composants.** `Root`, `Trigger`, `Anchor` éventuel, `Portal`, `Content`, `Close`, `Arrow` décoratif éventuel.

**Événements.** `onOpenChange`, clic trigger, Échap, clic extérieur, focus sortant selon comportement documenté.

**États.** Ouvert/fermé, côté et alignement effectifs. `data-state`, `data-side`, `data-align`.

**Contrôlé/non contrôlé.** Oui.

**Clavier.** Entrée/Espace ouvre via bouton, Échap ferme et rend le focus, Tab entre dans le contenu interactif puis sort sans trap non modal.

**Focus.** Focus initial seulement si contenu interactif ou demande explicite. Retour trigger à la fermeture clavier. Clic extérieur ne doit pas voler le focus de façon surprenante.

**ARIA/native.** Trigger `aria-haspopup` adapté, `aria-expanded`, `aria-controls`. Contenu rôle dialog non modal ou région nommée selon contenu ; ne pas mettre menu si ce n’est pas un menu.

**Positionnement.** Portail, placements simples, offset, flip basique si implémenté. Limites de collision documentées.

**Cas limites.** Scroll, resize, trigger près du bord, contenu long, popover dans dialog, fermeture au scroll ou non, mobile.

**Tests.** RTL expanded, ouverture/fermeture, Échap. Playwright focus, clic extérieur, position de base, scroll. Lecteur d’écran nom et état.

---

## 14. Tooltip — complexité élevée

**Objectif.** Aide courte non interactive, au survol et au focus.

**Usages.** Expliquer une icône, un raccourci, un libellé tronqué.  
**Non-usages.** Information essentielle unique, contenu interactif, erreur de formulaire, popover.

**API proposée.**

```tsx
<Tooltip.Provider delayDuration={300}>
  <Tooltip.Root>
    <Tooltip.Trigger aria-label="Enregistrer">…</Tooltip.Trigger>
    <Tooltip.Portal>
      <Tooltip.Content side="top">Enregistrer</Tooltip.Content>
    </Tooltip.Portal>
  </Tooltip.Root>
</Tooltip.Provider>
```

Props Provider : `delayDuration`, `skipDelayDuration` si justifié. Root : `open`, `defaultOpen`, `onOpenChange`, `delayDuration`. Content : `side`, `align`, `sideOffset`.

**Sous-composants.** `Provider`, `Root`, `Trigger`, `Portal`, `Content`, `Arrow` décoratif éventuel.

**Événements.** Survol, focus, blur, Échap, pointeur sortant, délais.

**États.** Ouvert/fermé, côté. `data-state="delayed-open" | "instant-open" | "closed"` si utile au style.

**Contrôlé/non contrôlé.** Oui, mais usage non contrôlé recommandé.

**Clavier.** Focus ouvre après délai ou immédiatement selon réglage, Échap ferme sans déplacer le focus, Tab ferme en quittant le trigger.

**Focus.** Ne prend jamais le focus. Le trigger garde son nom accessible propre ; le tooltip ne remplace pas un label manquant.

**ARIA/native.** Rôle tooltip, relation `aria-describedby` quand ouvert ou toujours selon stratégie testée. Éviter double annonce.

**Cas limites.** Touch, où le survol n’existe pas ; trigger disabled qui ne reçoit pas le focus ; texte long ; plusieurs tooltips ; scroll ; délai et intention de survol.

**Tests.** RTL description, focus/blur, Échap, délais avec timers. Playwright survol, focus, position, touch basique. Lecteur d’écran double annonce.

---

## 15. Avatar — complexité faible à moyenne

**Objectif.** Représenter une personne ou entité avec image et fallback.

**Usages.** Profil, commentaire, membre d’équipe.  
**Non-usages.** Image décorative de contenu, logo produit sans fallback adapté, groupe d’avatars en V1.

**API proposée.**

```tsx
<Avatar.Root>
  <Avatar.Image src="/yoann.jpg" alt="Yoann Mauline" />
  <Avatar.Fallback delayMs={600}>YM</Avatar.Fallback>
</Avatar.Root>
```

Props Root : `className`, `style`, ref. Image : attributs natifs image. Fallback : `delayMs`, enfants texte ou icône décorative.

**Sous-composants.** `Root`, `Image`, `Fallback`.

**Événements.** Chargement et erreur image transmis si l’appelant les fournit.

**États.** Image chargée, en chargement, erreur, fallback visible. `data-state` si utile.

**Contrôlé/non contrôlé.** Sans objet, état de chargement interne.

**Clavier.** Aucun, sauf si l’appelant place l’avatar dans un lien ou bouton, auquel cas ce parent porte l’interaction et le nom.

**Focus.** Non focusable par défaut.

**ARIA/native.** `alt` pertinent si l’image informe, `alt=""` si le nom est déjà adjacent. Fallback initiales ne doivent pas créer une annonce confuse ; documenter aria-hidden selon contexte.

**Cas limites.** Image lente, erreur 404, src qui change, cache, SSR, fallback immédiat qui clignote, initiales longues, image décorative.

**Tests.** RTL alt, fallback après erreur, délai, changement de src. Playwright chargement réel et erreur réseau simulée. Axe exemples.

---

## Ordre et jalons composants

1. Socle : Button, Input, Textarea, Avatar, Collapsible.
2. Formulaires : Checkbox, Switch, RadioGroup.
3. Disclosure/navigation : Accordion, Tabs.
4. Overlays : Tooltip, Popover, Dialog, AlertDialog.
5. Risque maximal : Select.

Chaque famille doit passer sa Definition of Done avant d’empiler la suivante. Les primitives partagées naissent dans cet ordre, pas avant.
