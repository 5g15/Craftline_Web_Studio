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
        <a href="#pricing" className="nav__cta" onClick={(e) => go(e, '#pricing')}>{brand.cta}</a>
        <button className="nav__burger" aria-label="Menu" onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
      <div className="nav__sheet">
        {nav.map((l) => <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a>)}
        <a href="#pricing" onClick={(e) => go(e, '#pricing')}>{brand.cta}</a>
      </div>
    </header>
  )
}

export function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <img
      src="img/craftline-logo.png"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className="logomark"
      style={{ width: size, height: size, borderRadius: 5, objectFit: 'cover', flexShrink: 0 }}
    />
  )
}
