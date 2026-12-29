'use client'

import { Check, Copy, Moon, Sun } from 'lucide-react'
import Link from 'next/link'
import { useState, useSyncExternalStore } from 'react'

export function ThemeToggle() {
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  )
  const [dark, setDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark',
  )

  function toggle() {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('nucleus-theme', next)
    } catch {
      // Le thème reste appliqué pour la session même sans stockage.
    }
    setDark(!dark)
  }

  return (
    <button
      type="button"
      className="icon-button"
      onClick={toggle}
      aria-label={dark ? 'Passer en thème clair' : 'Passer en thème sombre'}
      aria-pressed={mounted ? dark : undefined}
    >
      {mounted && dark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  )
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Nucleus UI, accueil">
          <span className="brand-mark" aria-hidden>
            n<em>.</em>
          </span>
          Nucleus UI
          <span className="alpha-tag">Alpha</span>
        </Link>
        <nav className="header-nav" aria-label="Navigation principale">
          <Link href="/components">Composants</Link>
          <Link href="/#installation" className="hide-mobile">
            Installation
          </Link>
          <a
            href="https://github.com/MaulineYoann/nucleus-ui"
            target="_blank"
            rel="noreferrer"
            className="hide-mobile"
          >
            GitHub
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-wordmark" aria-hidden>
          Nucleus<em>.</em>UI
        </p>
      </div>
      <div className="wrap footer-inner">
        <div>
          <strong style={{ color: 'var(--ink)' }}>Nucleus UI</strong> — branche ton design, garde un
          comportement correct.
          <br />
          Alpha en développement par Yoann Mauline. Licence MIT.
        </div>
        <nav className="footer-links" aria-label="Liens de pied de page">
          <Link href="/components">Composants</Link>
          <a href="https://github.com/MaulineYoann/nucleus-ui" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/yoann-mauline/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://www.malt.fr/profile/yoyaw" target="_blank" rel="noreferrer">
            Malt
          </a>
        </nav>
      </div>
    </footer>
  )
}

export function CodeBlock({ code, label = 'tsx' }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="code-block">
      <div className="code-head">
        <span>{label}</span>
        <button type="button" className="copy-button" onClick={copy} aria-live="polite">
          {copied ? <Check size={13} aria-hidden /> : <Copy size={13} aria-hidden />}
          {copied ? 'Copié' : 'Copier le code'}
        </button>
      </div>
      <pre aria-label={`Exemple de code ${label}`}>
        <code>{code}</code>
      </pre>
    </div>
  )
}
