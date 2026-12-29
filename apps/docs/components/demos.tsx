'use client'

import { Avatar, Button, Collapsible, Input, Textarea } from '@nucleus-ui/react'
import { ChevronDown } from 'lucide-react'
import { useState, type ChangeEvent, type FormEvent } from 'react'

export function HeroSpecimen() {
  const [saved, setSaved] = useState(false)
  return (
    <div className="specimen" aria-label="Aperçu interactif des composants Nucleus UI">
      <div className="specimen-head" aria-hidden>
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
        <span>specimen — composants réels, styles d’exemple</span>
      </div>
      <div className="specimen-body">
        <div className="specimen-row">
          <span className="specimen-label">Avatar</span>
          <Avatar.Root className="avatar">
            <Avatar.Image src="/avatar-demo.svg" alt="" />
            <Avatar.Fallback>YM</Avatar.Fallback>
          </Avatar.Root>
          <Avatar.Root className="avatar avatar-square">
            <Avatar.Image src="/image-absente.png" alt="" />
            <Avatar.Fallback>YM</Avatar.Fallback>
          </Avatar.Root>
          <span style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
            Image chargée, puis fallback après erreur.
          </span>
        </div>
        <form
          className="specimen-row"
          style={{ alignItems: 'flex-end' }}
          onSubmit={(event: FormEvent) => {
            event.preventDefault()
            setSaved(true)
          }}
        >
          <span className="specimen-label">Formulaire</span>
          <div className="field" style={{ flex: 1, minWidth: 200 }}>
            <label htmlFor="hero-email">Email professionnel</label>
            <Input
              id="hero-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="vous@entreprise.fr"
              className="input"
              onChange={() => setSaved(false)}
            />
          </div>
          <Button type="submit" className="btn btn-primary">
            Enregistrer
          </Button>
        </form>
        <div className="specimen-row">
          <span className="specimen-label">Collapsible</span>
          <Collapsible.Root className="panel" style={{ flex: 1, minWidth: 240 }}>
            <Collapsible.Trigger className="panel-trigger">
              Pourquoi headless ?
              <ChevronDown className="chev" size={18} aria-hidden />
            </Collapsible.Trigger>
            <Collapsible.Content className="panel-content">
              <p>
                Le comportement est géré : aria-expanded, clavier, état. Le style ci-dessus vient de
                cette page, pas du package.
              </p>
            </Collapsible.Content>
          </Collapsible.Root>
        </div>
      </div>
      <div className="specimen-foot" aria-live="polite">
        <span>data-state · aria-* · focus visible</span>
        <span>{saved ? '✓ formulaire soumis (démo)' : 'essayez au clavier : Tab, Entrée'}</span>
      </div>
    </div>
  )
}

function ButtonDemo() {
  const [clicks, setClicks] = useState(0)
  const [pending, setPending] = useState(false)
  return (
    <>
      <div className="row">
        <Button className="btn btn-primary" onClick={() => setClicks((value) => value + 1)}>
          Enregistrer
        </Button>
        <Button className="btn btn-secondary">Annuler</Button>
        <Button className="btn btn-ghost">Plus tard</Button>
        <Button className="btn btn-danger">Supprimer</Button>
        <Button className="btn btn-pill">Style pill, même API</Button>
      </div>
      <div className="row">
        <Button as="a" href="/components/input" className="btn btn-secondary">
          Lien vers Input
        </Button>
        <Button className="btn btn-primary" disabled>
          Désactivé
        </Button>
        <Button as="a" href="/components/input" className="btn btn-secondary" disabled>
          Lien désactivé
        </Button>
        <Button
          className="btn btn-primary"
          disabled={pending}
          aria-busy={pending}
          onClick={() => {
            setPending(true)
            window.setTimeout(() => setPending(false), 1600)
          }}
        >
          {pending ? 'Envoi…' : 'Simuler un envoi'}
        </Button>
      </div>
      <p className="state-readout" aria-live="polite">
        Clics sur « Enregistrer » : <strong>{clicks}</strong> — le lien désactivé n’a ni href ni
        place dans la tabulation.
      </p>
    </>
  )
}

function InputDemo() {
  const [email, setEmail] = useState('')
  const [touched, setTouched] = useState(false)
  const invalid = touched && email.length > 0 && !email.includes('@')
  return (
    <>
      <div className="field">
        <label htmlFor="demo-email">Email professionnel</label>
        <Input
          id="demo-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="vous@entreprise.fr"
          className="input"
          value={email}
          invalid={invalid}
          aria-describedby={invalid ? 'demo-email-error' : 'demo-email-help'}
          onChange={(event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value)}
          onBlur={() => setTouched(true)}
        />
        {invalid ? (
          <p className="error" id="demo-email-error">
            Cette adresse ne contient pas de @.
          </p>
        ) : (
          <p className="help" id="demo-email-help">
            Tapez une adresse sans @, puis sortez du champ : aria-invalid se pose tout seul.
          </p>
        )}
      </div>
      <div className="row" style={{ alignItems: 'flex-start', gap: 28 }}>
        <div className="field">
          <label htmlFor="demo-readonly">Lecture seule</label>
          <Input id="demo-readonly" className="input" readOnly defaultValue="yoann@exemple.fr" />
        </div>
        <div className="field">
          <label htmlFor="demo-disabled">Désactivé</label>
          <Input id="demo-disabled" className="input" disabled defaultValue="Non modifiable" />
        </div>
      </div>
    </>
  )
}

function TextareaDemo() {
  const [message, setMessage] = useState('')
  const max = 280
  return (
    <>
      <div className="field" style={{ maxWidth: 560, width: '100%' }}>
        <label htmlFor="demo-message">Votre retour sur l’alpha</label>
        <Textarea
          id="demo-message"
          name="message"
          rows={5}
          maxLength={max}
          placeholder="Ce qui marche, ce qui manque…"
          className="textarea"
          value={message}
          aria-describedby="demo-message-help"
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setMessage(event.target.value)}
        />
        <p className="help" id="demo-message-help">
          {message.length} / {max} caractères. Le compteur est relié au champ par aria-describedby.
        </p>
      </div>
      <div className="row" style={{ alignItems: 'flex-start', gap: 28 }}>
        <div className="field">
          <label htmlFor="demo-bio-invalid">Bio (invalide)</label>
          <Textarea
            id="demo-bio-invalid"
            className="textarea"
            rows={3}
            invalid
            defaultValue="Trop court"
            aria-describedby="demo-bio-error"
          />
          <p className="error" id="demo-bio-error">
            Au moins 80 caractères.
          </p>
        </div>
        <div className="field">
          <label htmlFor="demo-bio-disabled">Désactivé</label>
          <Textarea
            id="demo-bio-disabled"
            className="textarea"
            rows={3}
            disabled
            defaultValue="Verrouillé"
          />
        </div>
      </div>
    </>
  )
}

function AvatarDemo() {
  const [broken, setBroken] = useState(false)
  return (
    <>
      <div className="row" style={{ gap: 20 }}>
        <Avatar.Root className="avatar avatar-lg">
          <Avatar.Image
            src={broken ? '/image-absente.png' : '/avatar-demo.svg'}
            alt="Portrait illustré"
          />
          <Avatar.Fallback delayMs={300}>YM</Avatar.Fallback>
        </Avatar.Root>
        <Avatar.Root className="avatar">
          <Avatar.Image src="/avatar-demo.svg" alt="" />
          <Avatar.Fallback>YM</Avatar.Fallback>
        </Avatar.Root>
        <Avatar.Root className="avatar avatar-sm">
          <Avatar.Image alt="" />
          <Avatar.Fallback>YM</Avatar.Fallback>
        </Avatar.Root>
        <Avatar.Root className="avatar avatar-square">
          <Avatar.Image alt="" />
          <Avatar.Fallback>YM</Avatar.Fallback>
        </Avatar.Root>
      </div>
      <div className="row">
        <Button className="btn btn-secondary btn-sm" onClick={() => setBroken((value) => !value)}>
          {broken ? 'Réparer l’image' : 'Casser l’image'}
        </Button>
        <span style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
          Rond ou carré, trois tailles : ce sont les styles de cette page. Le fallback prend le
          relais en erreur, après 300 ms.
        </span>
      </div>
    </>
  )
}

function CollapsibleDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Collapsible.Root className="panel" style={{ width: '100%' }}>
        <Collapsible.Trigger className="panel-trigger">
          Détails de livraison (non contrôlé)
          <ChevronDown className="chev" size={18} aria-hidden />
        </Collapsible.Trigger>
        <Collapsible.Content className="panel-content">
          <p>Expédié sous 48 h. Le contenu fermé porte l’attribut hidden : ni focusable, ni lu.</p>
        </Collapsible.Content>
      </Collapsible.Root>
      <Collapsible.Root
        className="panel"
        style={{ width: '100%' }}
        open={open}
        onOpenChange={setOpen}
      >
        <Collapsible.Trigger className="panel-trigger">
          Filtres avancés (contrôlé)
          <ChevronDown className="chev" size={18} aria-hidden />
        </Collapsible.Trigger>
        <Collapsible.Content className="panel-content">
          <p>Votre état React décide. onOpenChange vous prévient à chaque bascule.</p>
        </Collapsible.Content>
      </Collapsible.Root>
      <div className="row">
        <Button className="btn btn-secondary btn-sm" onClick={() => setOpen((value) => !value)}>
          {open ? 'Fermer depuis l’extérieur' : 'Ouvrir depuis l’extérieur'}
        </Button>
        <p className="state-readout" aria-live="polite" style={{ margin: 0 }}>
          open = <strong>{String(open)}</strong>
        </p>
      </div>
      <Collapsible.Root className="panel" style={{ width: '100%' }} disabled>
        <Collapsible.Trigger className="panel-trigger">
          Section désactivée
          <ChevronDown className="chev" size={18} aria-hidden />
        </Collapsible.Trigger>
        <Collapsible.Content className="panel-content">
          <p>Inaccessible tant que disabled est actif.</p>
        </Collapsible.Content>
      </Collapsible.Root>
    </>
  )
}

export function ComponentDemo({ slug }: { slug: string }) {
  switch (slug) {
    case 'button':
      return <ButtonDemo />
    case 'input':
      return <InputDemo />
    case 'textarea':
      return <TextareaDemo />
    case 'avatar':
      return <AvatarDemo />
    case 'collapsible':
      return <CollapsibleDemo />
    default:
      return null
  }
}
