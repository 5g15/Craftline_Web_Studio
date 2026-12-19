import { useState, type MouseEvent } from 'react'
import { brand, nav, whatsappLink } from '../content'
import { scrollTo } from '../lib/lenis'

const previewHref = whatsappLink('Hi Isaac! I would like to request a free preview site from Craftline Web Studio.')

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
        <a href={previewHref} target="_blank" rel="noopener noreferrer" className="nav__cta">{brand.cta}</a>
        <button className="nav__burger" aria-label="Menu" onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
      <div className="nav__sheet">
        {nav.map((l) => <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a>)}
        <a href={previewHref} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>{brand.cta}</a>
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
