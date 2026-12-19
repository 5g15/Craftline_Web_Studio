import { useEffect, useRef, useState } from 'react'
import { packages, showcase, whatsappLink } from '../content'
import { onFrame } from '../lib/ticker'
import Ph from './Ph'

const nicheById = (id: string) => showcase.list.find((s) => s.id === id) ?? showcase.list[0]

export default function Packages() {
  const [hover, setHover] = useState(-1)
  const preview = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 })
  const sec = useRef<HTMLElement>(null)
  const [near, setNear] = useState(false)
  const hoverRef = useRef(-1)
  const listRef = useRef<HTMLUListElement>(null)
  hoverRef.current = hover

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect() } }, { rootMargin: '100% 0px' })
    io.observe(sec.current!)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const move = (e: PointerEvent) => { pos.current.tx = e.clientX; pos.current.ty = e.clientY }
    window.addEventListener('pointermove', move)
    const off = onFrame(() => {
      if (hoverRef.current >= 0 && listRef.current) {
        const b = listRef.current.getBoundingClientRect()
        if (pos.current.ty < b.top || pos.current.ty > b.bottom) setHover(-1)
      }
      if (hoverRef.current < 0 && Math.abs(pos.current.tx - pos.current.x) < 0.5) return
      const p = pos.current
      const dx = p.tx - p.x
      p.x += dx * 0.14; p.y += (p.ty - p.y) * 0.14
      if (preview.current) preview.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) rotate(${Math.max(-8, Math.min(8, dx * 0.08))}deg)`
    })
    return () => { off(); window.removeEventListener('pointermove', move) }
  }, [])

  return (
    <section className="pkgs" id="packages" ref={sec}>
      <div className="wrap">
        <div className="pkgs__head">
          <h2 className="display display--sm">{packages.title} <em>{packages.titleEm}</em></h2>
        </div>
      </div>
      <ul className="pkgs__list" ref={listRef} onPointerLeave={() => setHover(-1)}>
        <li className="pkgs__row pkgs__row--head" aria-hidden>
          <span>Tier</span><span>Package & Inclusions</span><span>Highlight</span><span>One-Time</span><span />
        </li>
        {packages.rows.map((r, i) => {
          const isPositive = Boolean(r.highlight || r.price === 'S$0')
          return (
            <li key={r.name} className={`pkgs__row ${r.highlight ? 'is-featured' : ''} ${hover === i ? 'is-hover' : ''}`} onPointerEnter={() => setHover(i)}>
              <span className="pkgs__tier">{r.tier}</span>
              <span className="pkgs__name">{r.name}<small>{r.subtitle}</small></span>
              <span className={`pkgs__badge ${isPositive ? 'is-sage' : ''}`}>
                {isPositive && <i className="pkgs__dot" aria-hidden />}
                {r.badge}
              </span>
              <span className="pkgs__price">{r.price}</span>
              <a className="pkgs__go" href={whatsappLink(r.whatsappText)} target="_blank" rel="noopener noreferrer">{r.ctaLabel} <span>→</span></a>
            </li>
          )
        })}
      </ul>
      <div className={`pkgs__preview ${hover >= 0 ? 'is-on' : ''}`} ref={preview} aria-hidden>
        {near && packages.rows.map((r, i) => {
          const s = nicheById(r.nicheId)
          return <Ph key={r.name} tone={s.ph.tone} label={s.ph.label} src={s.ph.src} className={hover === i ? 'is-on' : ''} />
        })}
      </div>
    </section>
  )
}
