import { ArrowRight, Code2 } from 'lucide-react'
import Link from 'next/link'
import { CodeBlock } from '../components/chrome'
import { HeroSpecimen } from '../components/demos'
import { components, planned } from '../lib/components'

const principles = [
  {
    title: 'Le natif d’abord',
    text: 'Un vrai bouton, un vrai champ, un vrai lien. Le navigateur connaît déjà le clavier et les lecteurs d’écran ; Nucleus UI ne réinvente pas ce qui marche.',
  },
  {
    title: 'L’état est visible',
    text: 'data-state, data-disabled, aria-expanded, aria-invalid : chaque état se lit dans le DOM et se style sans deviner ce qui se passe à l’intérieur.',
  },
  {
    title: 'Aucune magie visuelle',
    text: 'Pas de CSS imposé, pas de z-index surprise, pas d’animation obligatoire. Les styles de cette page sont des exemples, pas le produit.',
  },
  {
    title: 'Petite API, cas limites assumés',
    text: 'Mieux vaut refuser un cas que le gérer à moitié. Le Select de la 1.0 sera volontairement limité, et il sortira du périmètre si l’accessibilité ne tient pas.',
  },
]

const installCode = `# Pas encore publié sur npm : l’alpha se teste depuis le repo.
git clone https://github.com/MaulineYoann/nucleus-ui.git
cd nucleus-ui
pnpm install
pnpm build        # package @nucleus-ui/react
pnpm docs:dev     # ce site, en local`

const usageCode = `import { Button, Collapsible, Input } from '@nucleus-ui/react'

export function Example() {
  return (
    <form>
      <label htmlFor="email">Email</label>
      <Input id="email" name="email" type="email" required />
      <Button type="submit">Enregistrer</Button>

      <Collapsible.Root>
        <Collapsible.Trigger>Détails</Collapsible.Trigger>
        <Collapsible.Content>Plus d’informations ici.</Collapsible.Content>
      </Collapsible.Root>
    </form>
  )
}`

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div>
            <p className="hero-meta">
              <span>
                <strong>Alpha</strong> · 5 / 15 composants
              </span>
              <span>React 18 + 19</span>
              <span>0 dépendance runtime</span>
              <span>MIT</span>
            </p>
            <p className="eyebrow">Bibliothèque React headless</p>
            <h1>
              Branche ton design.
              <br />
              Garde un <span className="accent">comportement correct</span>.
            </h1>
            <p className="hero-lede">
              Nucleus UI fournit ce que les développeurs refont mal sous pression : focus, clavier,
              états, formulaires et sémantique. Aucun style imposé, aucun framework CSS requis, zéro
              dépendance runtime.
            </p>
            <div className="hero-actions">
              <Link href="/components" className="btn btn-primary">
                Voir les composants <ArrowRight size={17} aria-hidden />
              </Link>
              <a
                href="https://github.com/MaulineYoann/nucleus-ui"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Code2 size={17} aria-hidden /> Code source
              </a>
            </div>
            <p className="hero-note">
              État réel : <strong>5 composants sur 15</strong> prévus pour la 1.0, testés, API
              encore susceptible de bouger. Le package n’est pas encore publié sur npm.
            </p>
          </div>
          <HeroSpecimen />
        </div>
      </section>

      <section className="section section-ink" aria-labelledby="preuves">
        <div className="wrap">
          <div className="section-head">
            <span className="section-num">01</span>
            <h2 id="preuves">Ce qui est vrai aujourd’hui</h2>
          </div>
          <p className="section-lede">
            Pas de chiffres d’adoption inventés. Voici l’état vérifiable du projet, le reste est
            dans la roadmap.
          </p>
          <div className="proof-strip">
            <div>
              <div className="proof-value">5 / 15</div>
              <div className="proof-label">composants implémentés et testés</div>
            </div>
            <div>
              <div className="proof-value">0</div>
              <div className="proof-label">dépendance runtime dans le package</div>
            </div>
            <div>
              <div className="proof-value">18 + 19</div>
              <div className="proof-label">versions React visées en peer dependency</div>
            </div>
            <div>
              <div className="proof-value">MIT</div>
              <div className="proof-label">licence, ESM uniquement, TypeScript strict</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="principes">
        <div className="wrap">
          <div className="section-head">
            <span className="section-num">02</span>
            <h2 id="principes">Quatre principes, tenus dans le code</h2>
          </div>
          <p className="section-lede">
            Le marché a déjà d’excellentes primitives headless. Nucleus UI ne prétend pas inventer
            le genre : sa valeur est une API lisible, une documentation d’accessibilité exemplaire
            et des limites dites franchement.
          </p>
          <div className="principles">
            {principles.map((principle, index) => (
              <article className="principle" key={principle.title}>
                <span className="principle-num">{String(index + 1).padStart(2, '0')}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="composants">
        <div className="wrap">
          <div className="section-head">
            <span className="section-num">03</span>
            <h2 id="composants">Les composants en action</h2>
          </div>
          <p className="section-lede">
            Chaque page montre la démo réelle, le code copiable, les props, le clavier et les
            limites alpha. Essayez-les au clavier, c’est fait pour.
          </p>
          <div className="component-list">
            {components.map((component, index) => (
              <Link
                key={component.slug}
                href={`/components/${component.slug}`}
                className="component-row"
              >
                <span className="component-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="component-name">
                  {component.name} <span className="alpha-tag">{component.status}</span>
                </span>
                <p className="component-tagline">{component.tagline}</p>
                <ArrowRight className="component-arrow" size={20} aria-hidden />
              </Link>
            ))}
          </div>
          <p style={{ color: 'var(--muted)', margin: '28px 0 0' }}>
            Prévus pour la 1.0, pas encore implémentés :
          </p>
          <div className="planned-list">
            {planned.map((name) => (
              <span className="planned-chip" key={name}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section section-install"
        id="installation"
        aria-labelledby="installation-titre"
      >
        <div className="wrap">
          <div className="section-head">
            <span className="section-num">04</span>
            <h2 id="installation-titre">Installation et premier usage</h2>
          </div>
          <p className="section-lede">
            Le scope npm <code className="inline-code">@nucleus-ui</code> doit encore être sécurisé
            avant l’alpha publique. En attendant, tout se teste depuis le monorepo, ce site compris.
          </p>
          <div className="install-grid">
            <CodeBlock code={installCode} label="terminal" />
            <CodeBlock code={usageCode} label="Example.tsx" />
          </div>
          <div className="callout" style={{ marginTop: 28 }}>
            <strong>Ce que Nucleus UI ne fera pas pour vous</strong>
            <p>
              Choisir vos couleurs, écrire vos labels, décider de votre stratégie d’erreur de
              formulaire. Le package garantit le comportement et la sémantique ; le produit, le
              contenu et le style restent les vôtres. C’est le contrat headless, assumé.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
