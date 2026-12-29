import { Check, Eye, X } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CodeBlock } from '../../../components/chrome'
import { ComponentDemo } from '../../../components/demos'
import { components, getComponent } from '../../../lib/components'

export function generateStaticParams() {
  return components.map((component) => ({ slug: component.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const doc = getComponent(slug)
  if (!doc) return {}
  return { title: doc.name, description: doc.description }
}

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const doc = getComponent(slug)
  if (!doc) notFound()

  const index = components.findIndex((component) => component.slug === slug)
  const previous = components[index - 1]
  const next = components[index + 1]

  return (
    <article>
      <p className="breadcrumb">
        <Link href="/">Accueil</Link> / <Link href="/components">Composants</Link> / {doc.name}
      </p>
      <h1>
        {doc.name} <span className="alpha-tag">{doc.status}</span>
      </h1>
      <p className="page-tagline">{doc.tagline}</p>
      <p className="page-meta">
        <span>
          Statut <strong>{doc.status}</strong>
        </span>
        <span>
          Index {String(index + 1).padStart(2, '0')} / {String(components.length).padStart(2, '0')}
        </span>
        <span>Headless · aucun style imposé</span>
        <span>WCAG 2.2 AA visé</span>
      </p>
      <p className="page-description">{doc.description}</p>

      <section aria-labelledby="demo-titre">
        <h2 id="demo-titre" className="sr-only" style={{ position: 'absolute', left: -9999 }}>
          Démo interactive
        </h2>
        <div className="demo">
          <div className="demo-stage">
            <ComponentDemo slug={doc.slug} />
          </div>
          <p className="demo-note">
            <Eye size={16} aria-hidden />
            Démo réelle : ce sont les composants du package, stylés par les classes de ce site.
            Essayez au clavier.
          </p>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="code-titre">
        <h2 id="code-titre">Code d’utilisation</h2>
        <p>
          Exemple minimal copiable. Les classes CSS sont les vôtres : le package n’impose aucun
          style.
        </p>
        <CodeBlock code={doc.code} label={`${doc.name}Example.tsx`} />
      </section>

      <section className="docs-section" aria-labelledby="props-titre">
        <h2 id="props-titre">Props principales</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Prop</th>
                <th scope="col">Type</th>
                <th scope="col">Défaut</th>
                <th scope="col">Rôle</th>
              </tr>
            </thead>
            <tbody>
              {doc.props.map((prop) => (
                <tr key={prop.name}>
                  <td>
                    <code>{prop.name}</code>
                  </td>
                  <td>
                    <span className="type">{prop.type}</span>
                  </td>
                  <td>{prop.defaultValue}</td>
                  <td>{prop.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="a11y-titre">
        <h2 id="a11y-titre">Accessibilité</h2>
        <p>
          Cible WCAG 2.2 AA et patterns WAI-ARIA quand ils s’appliquent. Ce qui suit distingue ce
          que le composant garantit de ce qui reste à l’intégrateur.
        </p>
        <ul className="check-list">
          {doc.accessibility.map((item) => (
            <li key={item}>
              <Check size={18} aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="docs-section" aria-labelledby="clavier-titre">
        <h2 id="clavier-titre">Clavier</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Touches</th>
                <th scope="col">Effet</th>
              </tr>
            </thead>
            <tbody>
              {doc.keyboard.map((row) => (
                <tr key={row.keys}>
                  <td>
                    <code>{row.keys}</code>
                  </td>
                  <td>{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="usages-titre">
        <h2 id="usages-titre">Quand l’utiliser, quand l’éviter</h2>
        <div className="use-grid">
          <div className="use-card good">
            <h3>
              <Check size={17} aria-hidden /> Bon usage
            </h3>
            <p>{doc.useWhen}</p>
          </div>
          <div className="use-card bad">
            <h3>
              <X size={17} aria-hidden /> À éviter
            </h3>
            <p>{doc.avoidWhen}</p>
          </div>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="limites-titre">
        <h2 id="limites-titre">Limites alpha</h2>
        <ul className="check-list">
          {doc.limits.map((item) => (
            <li key={item}>
              <X size={18} aria-hidden style={{ color: 'var(--danger)' }} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <nav className="pager" aria-label="Composant précédent et suivant">
        {previous ? (
          <Link href={`/components/${previous.slug}`}>
            <span className="dir">Précédent</span>← {previous.name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/components/${next.slug}`} className="next">
            <span className="dir">Suivant</span>
            {next.name} →
          </Link>
        ) : null}
      </nav>
    </article>
  )
}
