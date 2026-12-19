import { useRef, useState } from 'react'
import { brand, closing, whatsappLink } from '../content'
import { useClock, useScrollProgress } from '../lib/hooks'
import { scrollTo } from '../lib/lenis'
import { LogoMark } from './Nav'
import Eclipse from './Eclipse'
import GummyCta from './GummyCta'

export default function Closing() {
  const ref = useRef<HTMLElement>(null)
  const t = useRef(0)
  const stage = useRef<HTMLDivElement>(null)

  useScrollProgress(ref, (_, r) => {
    const travel = r.height - window.innerHeight
    const p = Math.min(1, Math.max(0, -r.top / travel))
    t.current = Math.min(1, p / 0.8)
    stage.current!.style.setProperty('--end', Math.min(1, Math.max(0, (p - 0.7) / 0.25)).toFixed(3))
  })

  return (
    <section className="closing" ref={ref}>
      <div className="closing__stage" ref={stage}>
        <Eclipse tRef={t} />
        <div className="wrap closing__def">
          <p className="def"><b>{closing.word}</b> <span>{closing.phonetic}</span> <i>{closing.kind}</i></p>
          <p className="def__text">{closing.definition}</p>
        </div>
        <div className="closing__end">
          <h2 className="closing__title">
            {closing.title.map((l) => <span key={l}>{l}</span>)}
          </h2>
          <GummyCta
            idleLabel={brand.cta}
            doneLabel="Opening WhatsApp"
            href={whatsappLink('Hi Isaac! I would like to request a free preview site from Craftline Web Studio.')}
          />
        </div>
      </div>
    </section>
  )
}

function LiveClock({ name, tz }: { name: string; tz: string }) {
  const t = useClock(tz)
  return <span className="clock"><small>{name}</small>{t}</span>
}

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(brand.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${brand.email}`
    }
  }
  return (
    <button
      type="button"
      className={`foot__copy-email ${copied ? 'is-copied' : ''}`}
      onClick={copy}
      aria-live="polite"
    >
      {copied ? 'Copied email' : brand.email}
    </button>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__grid">
        <div className="foot__brand"><LogoMark size={26} /><span>{brand.name}</span></div>
        <div className="foot__clocks">
          {closing.clocks.map((c) =>
            'tz' in c && c.tz
              ? <LiveClock key={c.name} name={c.name} tz={c.tz} />
              : <span key={c.name} className={`clock ${c.name === 'Hosting' ? 'clock--sage' : ''}`}><small>{c.name}</small>{c.staticText}</span>
          )}
        </div>
        <div className="foot__links">
          <CopyEmail />
          {closing.links.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => { e.preventDefault(); scrollTo(l.href) }}>{l.label}</a>
          ))}
        </div>
        <p className="foot__copy">© {new Date().getFullYear()} {brand.name}, {brand.location}. All rights reserved.</p>
      </div>
    </footer>
  )
}
