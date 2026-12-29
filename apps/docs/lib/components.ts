export type PropRow = { name: string; type: string; defaultValue: string; description: string }

export type ComponentDoc = {
  slug: string
  name: string
  tagline: string
  description: string
  status: 'Alpha'
  code: string
  props: PropRow[]
  accessibility: string[]
  keyboard: { keys: string; action: string }[]
  limits: string[]
  useWhen: string
  avoidWhen: string
}

export const components: ComponentDoc[] = [
  {
    slug: 'button',
    name: 'Button',
    tagline: 'Une action, ou un lien. Jamais une div déguisée.',
    description:
      'Un vrai bouton HTML par défaut, un vrai lien avec as="a". Nucleus UI gère la sémantique et l’état désactivé, votre produit garde le style.',
    status: 'Alpha',
    code: `import { Button } from '@nucleus-ui/react'

export function Example() {
  return (
    <>
      <Button className="btn-primary" onClick={() => save()}>
        Enregistrer
      </Button>
      <Button as="a" href="/components" className="btn-secondary">
        Voir les composants
      </Button>
      <Button disabled>Envoi en cours…</Button>
    </>
  )
}`,
    props: [
      {
        name: 'as',
        type: "'button' | 'a'",
        defaultValue: "'button'",
        description: 'Élément rendu : bouton natif ou lien natif.',
      },
      {
        name: 'type',
        type: "'button' | 'submit' | 'reset'",
        defaultValue: "'button'",
        description: 'Évite les soumissions accidentelles dans un formulaire.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Natif sur bouton ; sur lien, href retiré, aria-disabled et tabIndex={-1}.',
      },
      { name: 'href', type: 'string', defaultValue: '—', description: 'Destination quand as="a".' },
      {
        name: '...props natifs',
        type: 'ButtonHTMLAttributes | AnchorHTMLAttributes',
        defaultValue: '—',
        description: 'className, style, onClick, aria-* et ref sont transmis à l’élément rendu.',
      },
    ],
    accessibility: [
      'Aucun rôle ajouté : le navigateur annonce déjà bouton ou lien.',
      'Un lien désactivé sort de la tabulation et bloque le clic, au lieu de rester focusable sans effet.',
      'Un bouton icône seule doit recevoir un nom accessible de votre part, par exemple aria-label.',
      'Le focus visible fait partie de votre style : les exemples de cette page montrent un anneau net.',
    ],
    keyboard: [
      { keys: 'Entrée / Espace', action: 'Active le bouton (comportement natif).' },
      { keys: 'Entrée', action: 'Suit le lien quand as="a".' },
      { keys: 'Tab', action: 'Atteint le bouton ou le lien, sauf état désactivé.' },
    ],
    limits: [
      'Pas de prop loading en alpha : composez disabled avec aria-busy si votre produit a un état d’attente.',
      'Aucune variante visuelle imposée : primary, ghost ou danger sont des styles d’exemple, pas l’API.',
    ],
    useWhen:
      'Déclencher une action, soumettre un formulaire, ou naviguer avec l’apparence d’un bouton.',
    avoidWhen: 'Onglet, interrupteur ou élément décoratif cliquable : ce sont d’autres patterns.',
  },
  {
    slug: 'input',
    name: 'Input',
    tagline: 'Le champ natif, avec un état invalide propre.',
    description:
      'Un vrai input HTML, contrôlé ou non contrôlé comme React l’attend. La prop invalid pose aria-invalid et data-invalid, sans réinventer le navigateur.',
    status: 'Alpha',
    code: `import { Input } from '@nucleus-ui/react'

export function Example({ error }: { error?: string }) {
  return (
    <div>
      <label htmlFor="email">Email professionnel</label>
      <Input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        required
        invalid={Boolean(error)}
        aria-describedby={error ? 'email-error' : undefined}
      />
      {error ? <p id="email-error">{error}</p> : null}
    </div>
  )
}`,
    props: [
      {
        name: 'invalid',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Pose aria-invalid="true" et data-invalid pour le style.',
      },
      {
        name: 'value / defaultValue',
        type: 'string | number | readonly string[]',
        defaultValue: '—',
        description: 'Contrôlé ou non contrôlé, exactement comme un input React natif.',
      },
      {
        name: 'disabled / readOnly / required',
        type: 'boolean',
        defaultValue: 'false',
        description: 'États natifs, exposés aussi en data-disabled, data-readonly, data-required.',
      },
      {
        name: '...props natifs',
        type: 'InputHTMLAttributes<HTMLInputElement>',
        defaultValue: '—',
        description: 'type, name, autoComplete, inputMode, aria-describedby, ref…',
      },
    ],
    accessibility: [
      'Toujours un label visible lié par htmlFor et id ; le placeholder ne remplace pas le label.',
      'Reliez aide et erreur avec aria-describedby pour qu’elles soient annoncées avec le champ.',
      'invalid annonce l’erreur sans déplacer le focus : la stratégie de formulaire reste à votre application.',
      'readOnly reste focusable et lisible, disabled sort de la tabulation et n’est pas soumis.',
    ],
    keyboard: [
      { keys: 'Tab / Maj+Tab', action: 'Entre et sort du champ.' },
      { keys: 'Saisie', action: 'Comportement natif du type choisi : email, recherche, nombre…' },
    ],
    limits: [
      'Pas de masque de saisie, pas d’éditeur riche, pas de date picker custom en alpha.',
      'Aucun composant Field imposé : label, aide et erreur restent composés par votre produit.',
    ],
    useWhen: 'Texte, email, mot de passe, recherche ou nombre quand le natif convient.',
    avoidWhen: 'Édition riche ou saisie complexe qui demande un vrai composant dédié.',
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    tagline: 'Plusieurs lignes, même contrat que Input.',
    description:
      'Un textarea natif avec la même logique d’état que Input : invalid, disabled, readOnly, required et attributs data-* pour styler sans deviner.',
    status: 'Alpha',
    code: `import { Textarea } from '@nucleus-ui/react'

export function Example() {
  return (
    <div>
      <label htmlFor="message">Message</label>
      <Textarea
        id="message"
        name="message"
        rows={5}
        maxLength={500}
        aria-describedby="message-help"
      />
      <p id="message-help">500 caractères maximum.</p>
    </div>
  )
}`,
    props: [
      {
        name: 'invalid',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Pose aria-invalid="true" et data-invalid.',
      },
      {
        name: 'rows',
        type: 'number',
        defaultValue: '—',
        description: 'Hauteur initiale native du champ.',
      },
      {
        name: 'value / defaultValue',
        type: 'string',
        defaultValue: '—',
        description: 'Contrôlé ou non contrôlé, comme React natif.',
      },
      {
        name: '...props natifs',
        type: 'TextareaHTMLAttributes<HTMLTextAreaElement>',
        defaultValue: '—',
        description: 'maxLength, disabled, readOnly, required, aria-describedby, ref…',
      },
    ],
    accessibility: [
      'Label visible obligatoire, aide et compteur reliés par aria-describedby.',
      'Laissez le redimensionnement natif sauf raison produit claire : certaines personnes en ont besoin.',
      'Un compteur de caractères ne doit pas annoncer chaque frappe ; annoncez les seuils, pas le bruit.',
    ],
    keyboard: [
      { keys: 'Tab / Maj+Tab', action: 'Entre et sort du champ.' },
      { keys: 'Entrée', action: 'Ajoute une ligne, sans soumettre le formulaire.' },
    ],
    limits: [
      'Pas d’auto-resize imposé en alpha : si votre produit en veut un, c’est un choix d’exemple, pas un comportement surprise.',
      'Pas de mise en forme riche : c’est du texte, assumé.',
    ],
    useWhen: 'Message, description, commentaire, retour utilisateur.',
    avoidWhen:
      'Texte court sur une ligne : Input fera mieux, avec le bon type et le bon clavier mobile.',
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    tagline: 'Une image, un fallback, aucun trou dans l’interface.',
    description:
      'Root, Image et Fallback composables. Si l’image charge lentement ou échoue, les initiales prennent le relais, avec un délai pour éviter le clignotement.',
    status: 'Alpha',
    code: `import { Avatar } from '@nucleus-ui/react'

export function Example() {
  return (
    <Avatar.Root className="avatar">
      <Avatar.Image src="/yoann.jpg" alt="Yoann Mauline" />
      <Avatar.Fallback delayMs={600}>YM</Avatar.Fallback>
    </Avatar.Root>
  )
}`,
    props: [
      {
        name: 'Avatar.Root',
        type: 'HTMLAttributes<HTMLSpanElement>',
        defaultValue: '—',
        description: 'Conteneur, expose data-state : idle, loading, loaded ou error.',
      },
      {
        name: 'Avatar.Image',
        type: 'ImgHTMLAttributes<HTMLImageElement>',
        defaultValue: '—',
        description: 'src, alt, onLoad et onError natifs. Sans src ou en erreur, rien n’est rendu.',
      },
      {
        name: 'Avatar.Fallback delayMs',
        type: 'number',
        defaultValue: '0',
        description: 'Délai avant d’afficher le fallback, pour éviter un flash sur image rapide.',
      },
    ],
    accessibility: [
      'alt pertinent si l’image informe ; alt="" si le nom est déjà écrit juste à côté.',
      'Les initiales du fallback ne doivent pas créer une annonce confuse : masquez-les si le nom adjacent suffit.',
      'L’avatar seul n’est pas focusable. Dans un lien ou un bouton, c’est le parent qui porte le nom et l’interaction.',
    ],
    keyboard: [
      { keys: '—', action: 'Aucune interaction clavier propre : ce n’est pas un contrôle.' },
    ],
    limits: [
      'Pas de groupe d’avatars en alpha.',
      'Le recadrage, la forme et les tailles sont vos styles : le package ne décide ni rond ni carré.',
    ],
    useWhen: 'Profil, commentaire, membre d’équipe, auteur d’un contenu.',
    avoidWhen: 'Image de contenu ou logo produit : un vrai élément image documenté fera mieux.',
  },
  {
    slug: 'collapsible',
    name: 'Collapsible',
    tagline: 'Afficher ou masquer, avec aria-expanded juste.',
    description:
      'Root, Trigger et Content. Contrôlé ou non contrôlé, contenu fermé réellement caché, aria-expanded et aria-controls toujours cohérents.',
    status: 'Alpha',
    code: `import { Collapsible } from '@nucleus-ui/react'

export function Example() {
  return (
    <Collapsible.Root className="panel">
      <Collapsible.Trigger className="panel-trigger">
        Détails de livraison
      </Collapsible.Trigger>
      <Collapsible.Content className="panel-content">
        Expédié sous 48 h, suivi par email.
      </Collapsible.Content>
    </Collapsible.Root>
  )
}`,
    props: [
      {
        name: 'open',
        type: 'boolean',
        defaultValue: '—',
        description: 'Mode contrôlé : votre état décide.',
      },
      {
        name: 'defaultOpen',
        type: 'boolean',
        defaultValue: 'false',
        description: 'État initial en mode non contrôlé.',
      },
      {
        name: 'onOpenChange',
        type: '(open: boolean) => void',
        defaultValue: '—',
        description: 'Appelé à chaque bascule demandée.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Bloque la bascule et désactive le trigger.',
      },
      {
        name: 'data-state',
        type: "'open' | 'closed'",
        defaultValue: '—',
        description: 'Exposé sur Root, Trigger et Content pour styler chaque état.',
      },
    ],
    accessibility: [
      'Le trigger est un vrai bouton avec aria-expanded et aria-controls vers le contenu.',
      'Contenu fermé : attribut hidden, donc ni focusable ni lu comme visible.',
      'Le focus reste sur le trigger après bascule, là où la personne vient d’agir.',
    ],
    keyboard: [
      { keys: 'Entrée / Espace', action: 'Ouvre ou ferme, comportement natif du bouton.' },
      { keys: 'Tab', action: 'Atteint le trigger, puis le contenu seulement s’il est ouvert.' },
    ],
    limits: [
      'Ce n’est ni un menu, ni un popover, ni un accordéon complet : un seul bloc, un seul déclencheur.',
      'Aucune animation imposée : si vous animez la hauteur, respectez prefers-reduced-motion.',
    ],
    useWhen: 'Détails, filtres avancés, aide contextuelle, informations secondaires.',
    avoidWhen:
      'Navigation ou actions flottantes : attendez Popover et Dialog, prévus dans la roadmap 1.0.',
  },
]

export const planned = [
  'Checkbox',
  'RadioGroup',
  'Switch',
  'Select',
  'Tabs',
  'Accordion',
  'Dialog',
  'AlertDialog',
  'Popover',
  'Tooltip',
]

export function getComponent(slug: string) {
  return components.find((component) => component.slug === slug)
}
