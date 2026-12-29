# Roadmap et Definition of Done

## Principe

La roadmap est par jalons de qualité, pas par promesse de dates. Les durées dépendent du temps réel de Yoann et des retours. Ne pas sacrifier l’accessibilité pour tenir un calendrier inventé.

## Phase 0 — Cadrage et nom

- Valider ce dossier et les arbitrages.
- Sécuriser nom, organisation npm, repo GitHub.
- Bootstrap monorepo pnpm, TypeScript, lint, tests, CI minimale.
- Consumer-test vide mais réel.
- Aucun composant public encore.

Sortie : un package qui build, se packe et s’installe, même avec un seul composant expérimental non annoncé.

## Phase 1 — Socle alpha

Composants : Button, Input, Textarea, Avatar, Collapsible.

- Conventions API appliquées.
- Documentation sobre avec exemples stylés.
- Tests RTL et Playwright de base.
- Première alpha seulement si installation externe prouvée.

Sortie : feedback sur API, nom, installation, documentation.

## Phase 2 — Formulaires alpha avancée

Composants : Checkbox, Switch, RadioGroup.

- Participation aux formulaires testée.
- Labels, erreurs, required, invalid documentés.
- Première passe lecteur d’écran.

Sortie : alpha utilisable pour formulaires simples, API encore mouvante.

## Phase 3 — Disclosure et navigation bêta partielle

Composants : Accordion, Tabs.

- Roving tabindex stabilisé.
- Patterns APG documentés et testés.
- Gel progressif des API simples.

Sortie : bêta partielle possible si les composants précédents sont stables.

## Phase 4 — Overlays

Composants : Tooltip, Popover, Dialog, AlertDialog.

- Portail, dismissal, focus, scroll lock, retour de focus.
- Tests Playwright et lecteurs d’écran renforcés.
- Documentation des limites de positionnement.

Sortie : bêta complète hors Select, ou bêta avec Select expérimental clairement marqué.

## Phase 5 — Select

- Prototype isolé, pattern listbox, typeahead, formulaire, mobile.
- Décision go/no-go pour la 1.0 fondée sur tests, pas sur l’envie de compléter la liste.

Sortie : Select inclus, reporté ou retiré de la 1.0 avec raison écrite.

## Phase 6 — Stabilisation 1.0

- Gel API.
- Matrice React 18/19 complète.
- Documentation Modern Product finalisée.
- Audit accessibilité manuel consigné.
- Tarball, provenance, changelog, guide de migration alpha/bêta vers 1.0.
- Politique de support.

Sortie : 1.0 seulement si les 15 composants retenus passent la Definition of Done, ou périmètre réduit assumé.

## Definition of Done par composant

Un composant est terminé quand :

- fiche de spécification à jour ;
- API publique typée et documentée ;
- exemples minimal, stylé, disabled/invalid/contrôlé selon pertinence ;
- clavier documenté et testé ;
- focus testé en navigateur réel pour les patterns concernés ;
- rôles, noms, états vérifiés ;
- formulaire testé si pertinent ;
- SSR/hydratation sans erreur sur l’exemple ;
- tests unitaires/RTL/Playwright proportionnés au risque ;
- axe sans violation critique sur les exemples ;
- limites connues écrites ;
- changeset si changement public ;
- aucune dépendance ou abstraction injustifiée.

## Definition of Done globale release

- CI verte sur le niveau requis.
- Tarball inspecté et installé dans consumer-test.
- Changelog relu.
- Documentation à jour avec la version.
- Compatibilité React annoncée égale à la compatibilité testée.
- Aucun bug d’accessibilité critique connu non documenté.
- Procédure de rollback ou de correctif comprise : publier une version corrective, ne jamais réécrire une version npm publiée.

## Ce qui peut faire dérailler la roadmap

- Vouloir finir Select avant les overlays.
- Polir la documentation avant de stabiliser les API.
- Ajouter des composants demandés sans fiche.
- Confondre alpha publique et promesse de stabilité.
- Traiter l’accessibilité comme une passe finale.
