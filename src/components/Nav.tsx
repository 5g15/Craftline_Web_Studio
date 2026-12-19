import { useState, type MouseEvent } from 'react'
import { brand, nav } from '../content'
import { scrollTo } from '../lib/lenis'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const go = (e: MouseEvent, href: string) => { e.preventDefault(); setOpen(false); scrollTo(href) }
  return (
    <header className={`nav ${open ? 'is-open' : ''}`}>
      <div className="nav__bar">
        <a href="#top" className="nav__logo" onClick={(e) => go(e, '#top')}>
          <LogoMark /> <span>{brand.shortName}</span>
        </a>
        <nav className="nav__links">
          {nav.map((l) => <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a>)}
        </nav>
        <a href="#packages" className="nav__cta" onClick={(e) => go(e, '#packages')}>{brand.cta}</a>
        <button className="nav__burger" aria-label="Menu" onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
      <div className="nav__sheet">
        {nav.map((l) => <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a>)}
        <a href="#packages" onClick={(e) => go(e, '#packages')}>{brand.cta}</a>
      </div>
    </header>
  )
}

export function LogoMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="logomark">
      <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 7.5A5.5 5.5 0 1 0 16 16.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="16" cy="12" r="1.8" fill="currentColor" />
    </svg>
  )
}
