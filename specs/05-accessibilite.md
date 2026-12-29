# Accessibilité

## Objectif et honnêteté

Cible : WCAG 2.2 niveau AA pour les comportements fournis et les exemples de documentation. Les patterns suivent les WAI-ARIA Authoring Practices Guide quand ils existent.

Une librairie headless ne peut pas garantir à elle seule la conformité d’une application. Elle peut garantir des comportements, une sémantique et des états corrects. L’intégrateur reste responsable des contrastes, du focus visible, des libellés, de l’ordre du contenu et des styles.

Ne jamais écrire « accessible par défaut » sans préciser ce qui est fourni et ce qui reste à faire.

## Responsabilités

| Sujet | Nucleus UI | Intégrateur |
|---|---|---|
| Rôles et états | Fournis quand nécessaires | Ne pas les contredire |
| Clavier | Patterns implémentés et testés | Ne pas intercepter les touches sans raison |
| Focus | Trap, retour, roving tabindex selon pattern | Style de focus visible |
| Labels | Relations construites | Texte des labels et erreurs |
| Contrastes | Exemples conformes | Couleurs réelles du produit |
| Mouvement | Aucune animation imposée | Respecter reduced motion dans ses styles |
| Contenu | Structure sémantique | Titres, ordre de lecture, langage clair |

## Clavier

- Tab et Shift+Tab suivent l’ordre logique du DOM, sauf pattern APG contraire documenté.
- Flèches pour Tabs, RadioGroup, Select et Accordion quand le pattern le prévoit.
- Home/End quand le pattern les recommande.
- Entrée et Espace selon l’élément natif ou le pattern.
- Échap ferme l’overlay le plus proche quand c’est attendu, sans fermer toute la page par accident.
- Aucun raccourci global imposé en V1.
- Les éléments désactivés sont sautés selon le pattern, sans créer de piège.

## Focus

- Le focus visible est une responsabilité de style, mais la doc fournit des exemples nets et ne supprime jamais l’outline sans remplacement.
- Dialog et AlertDialog : focus initial logique, trap, retour au déclencheur.
- Popover : focus selon contenu interactif ou non, retour au déclencheur à la fermeture clavier.
- Tooltip : jamais de contenu interactif, ne doit pas voler le focus.
- Select : focus sur le déclencheur ou la listbox selon pattern retenu, retour propre après sélection ou annulation.
- Aucune perte de focus vers `body` après fermeture, suppression ou désactivation si un retour logique existe.
- Si l’élément déclencheur disparaît, prévoir un repli documenté.

## Sémantique

- HTML natif prioritaire : button, input, textarea, label, fieldset/legend quand pertinent, a pour les liens.
- ARIA seulement pour combler un manque réel.
- États : `aria-expanded`, `aria-selected`, `aria-checked`, `aria-invalid`, `aria-required`, `aria-disabled` seulement quand l’attribut natif ne suffit pas.
- Relations : `aria-labelledby`, `aria-describedby`, `aria-controls`, `aria-owns` avec parcimonie et tests.
- Les titres de Dialog et AlertDialog sont requis ou fortement recommandés, avec avertissement de développement si absents.

## Formulaires et erreurs

- Chaque contrôle a un nom accessible.
- Les erreurs sont reliées par `aria-describedby` et annoncées quand elles apparaissent dynamiquement, via une région live appropriée côté application ou exemple.
- `invalid` ne doit pas être seulement rouge.
- Les instructions de format sont disponibles avant l’erreur quand elles sont nécessaires.

## Mouvement et affichage

- Aucune animation obligatoire dans le package.
- Les exemples respectent `prefers-reduced-motion`.
- Les exemples de style visent contraste AA, cibles tactiles suffisantes et focus visible.
- Le contenu ne doit pas dépendre uniquement de la couleur, du survol ou d’une icône sans texte.

## Lecteurs d’écran et navigateurs

Matrice manuelle minimale avant bêta, puis avant 1.0 :

- NVDA + Chrome ou Firefox sur Windows.
- VoiceOver + Safari sur macOS.
- VoiceOver + Safari iOS pour Dialog, Select, Switch, Tabs si possible.
- TalkBack + Chrome Android pour les contrôles de formulaire critiques si accès disponible.

Tester : nom, rôle, état, valeur, ouverture/fermeture, erreurs, retour de focus, navigation par titres et formulaires.

## Tests automatisés et limites

Axe et équivalents détectent des violations structurelles : labels manquants, rôles invalides, contrastes dans les exemples rendus. Ils ne prouvent ni un parcours clavier sensé, ni une annonce lecteur d’écran correcte, ni un focus trap humainement acceptable.

Donc :

- axe sur les exemples et composants rendus ;
- tests RTL par rôle et nom accessible ;
- Playwright pour clavier et focus réels ;
- sessions manuelles lecteur d’écran consignées ;
- aucune promesse de conformité fondée uniquement sur axe.

## Definition of Done accessibilité

Un composant est prêt quand son pattern APG ou natif est nommé, ses touches sont documentées, ses états sont annoncés correctement dans les tests, son focus ne se perd pas, et un exemple stylé passe les vérifications automatiques sans violation critique.
