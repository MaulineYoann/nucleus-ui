'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { components, planned } from '../../lib/components'

export default function ComponentsLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  return (
    <div className="docs-layout">
      <aside className="sidebar">
        <nav aria-label="Documentation des composants">
          <h2>Fondations</h2>
          <ul>
            <li>
              <Link href="/#installation">Installation</Link>
            </li>
            <li>
              <Link href="/#principes">Principes headless</Link>
            </li>
            <li>
              <Link
                href="/components"
                aria-current={pathname === '/components' ? 'page' : undefined}
              >
                Tous les composants
              </Link>
            </li>
          </ul>
          <h2>Composants · alpha</h2>
          <ul>
            {components.map((component) => {
              const href = `/components/${component.slug}`
              return (
                <li key={component.slug}>
                  <Link href={href} aria-current={pathname === href ? 'page' : undefined}>
                    {component.name}
                  </Link>
                </li>
              )
            })}
          </ul>
          <h2 className="planned-title">Prévus pour la 1.0</h2>
          <ul aria-label="Composants prévus, non implémentés">
            {planned.map((name) => (
              <li key={name} className="planned">
                {name} <span>bientôt</span>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <div className="docs-main">{children}</div>
    </div>
  )
}
