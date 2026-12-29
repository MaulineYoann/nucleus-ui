import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { components, planned } from '../../lib/components'

export const metadata: Metadata = {
  title: 'Composants',
  description:
    'Les cinq composants Nucleus UI implémentés en alpha : Button, Input, Textarea, Avatar et Collapsible, avec démos interactives, code et notes d’accessibilité.',
}

export default function ComponentsPage() {
  return (
    <>
      <p className="breadcrumb">
        <Link href="/">Accueil</Link> / Composants
      </p>
      <h1>Composants</h1>
      <p className="page-meta">
        <span>
          <strong>5 implémentés</strong> / 15 prévus 1.0
        </span>
        <span>Démos réelles</span>
        <span>Code copiable</span>
        <span>Clavier documenté</span>
      </p>
      <p className="page-description">
        Cinq primitives implémentées et testées sur les quinze prévues pour la 1.0. Chaque page
        contient une démo réelle qui utilise le package du monorepo, le code à copier, les props, le
        comportement clavier et les limites connues. Les styles des démos appartiennent à ce site,
        jamais au package.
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
      <section className="docs-section" aria-labelledby="roadmap">
        <h2 id="roadmap">Roadmap 1.0</h2>
        <p>
          Ordre prévu : Checkbox, Switch et RadioGroup d’abord, puis Accordion et Tabs, ensuite les
          overlays, et Select en dernier, dans un périmètre volontairement limité.
        </p>
        <div className="planned-list">
          {planned.map((name) => (
            <span className="planned-chip" key={name}>
              {name}
            </span>
          ))}
        </div>
      </section>
    </>
  )
}
