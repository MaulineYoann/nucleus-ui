import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SiteFooter, SiteHeader } from '../components/chrome'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Nucleus UI — composants React headless et accessibles',
    template: '%s — Nucleus UI',
  },
  description:
    'Primitives React headless, composables et type-safe. Branche ton design, garde un comportement correct : focus, clavier, états et sémantique gérés, aucun style imposé.',
}

const themeScript = `(function(){try{var t=localStorage.getItem('nucleus-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.dataset.theme='dark'}}catch(e){}})()`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        <SiteHeader />
        <main id="contenu">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
