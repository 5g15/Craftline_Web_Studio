import { useEffect, useMemo, useRef, useState } from 'react'
import { proof } from '../content'
import { rng } from '../lib/rng'
import { onFrame } from '../lib/ticker'
import { getLenis } from '../lib/lenis'

export const ROT0 = 1.25
export const STEP = 0.32

function BlueprintArt({ seed }: { seed: number }) {
  const { pts, path } = useMemo(() => {
    const r = rng(seed * 97 + 5)
    const pts = Array.from({ length: 5 + Math.floor(r() * 3) }, () => ({ x: 16 + r() * 68, y: 16 + r() * 68, s: 1.2 + r() * 2.0 }))
    const sorted = [...pts].sort((a, b) => a.x - b.x)
    return { pts, path: sorted.slice(0, 4 + Math.floor(r() * 2)).map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') }
  }, [seed])
  return (
    <svg viewBox="0 0 100 100" aria-hidden>
      <path d="M0 25H100M0 50H100M0 75H100M25 0V100M50 0V100M75 0V100" className="art__grid" />
      <circle cx="50" cy="50" r="36" className="art__ring" />
      <polyline points={path} className="art__line" />
      {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.s} className="art__node" />)}
    </svg>
  )
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const cardSize = (vw: number, vh: number): number => vw < 760 ? Math.min(vw * 0.44, vh * 0.27) : clamp(Math.min(vw * 0.16, vh * 0.3), 140, 280)
const pad = (v: number) => String(v).padStart(2, '0')
const settle = (x: number) => { const i = Math.floor(x), f = clamp((x - i - 0.18) / 0.64, 0, 1); return i + f * f * (3 - 2 * f) }

interface Drag { x: number; y0: number; moved: boolean; id: number }

export default function Proof() {
  const n = proof.list.length
  const [i, setI] = useState(0)
  const ref = useRef<HTMLElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const flood = useRef<HTMLDivElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const wheel = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLButtonElement | null)[]>([])
  const drag = useRef<Drag | null>(null)

  const getTiming = () => {
    const vh = window.innerHeight
    const mobile = window.innerWidth <= 768
    const boxH = ref.current?.getBoundingClientRect().height || vh * (mobile ? 2.4 : 6.17)
    if (!mobile) return { rot0: ROT0, step: STEP, gEnd: 0.95, rStart: 0.7, rDur: 0.45 }
    const rot0 = 0.4
    const avail = Math.max(0.5, boxH / vh - 1.0 - rot0)
    return { rot0, step: avail / Math.max(1, n - 1), gEnd: 0.35, rStart: 0.22, rDur: 0.22 }
  }
  const yFor = (k: number) => {
    const { rot0, step } = getTiming()
    const top = ref.current!.getBoundingClientRect().top + window.scrollY
    return top + (rot0 + k * step) * window.innerHeight
  }
  const goTo = (k: number, fast?: boolean) => {
    k = clamp(k, 0, n - 1)
    const l = getLenis()
    if (l) l.scrollTo(yFor(k), { duration: fast ? 0.7 : clamp(0.7 + Math.abs(k - i) * 0.12, 0.8, 1.6) })
    else window.scrollTo({ top: yFor(k), behavior: 'smooth' })
  }
  const go = (d: number) => goTo(i + d, true)

  useEffect(() => {
    let disp = 0, cur = 0, last = performance.now()
    return onFrame((now) => {
      if (!ref.current || !inner.current) return
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      const vh = window.innerHeight, vw = window.innerWidth
      const box = ref.current.getBoundingClientRect()
      if (box.top > vh * 1.2 || box.bottom < -vh * 0.2) return
      const { rot0, step, gEnd, rStart, rDur } = getTiming()
      const t = -box.top / vh

      const g = clamp(t / gEnd, 0, 1)
      const r = clamp((t - rStart) / rDur, 0, 1)
      const shot = document.querySelector<HTMLElement>('.shot')
      const b = shot && shot.offsetParent ? shot.getBoundingClientRect() : null
      const x = b ? b.left + b.width / 2 : vw / 2
      const y = b ? b.top + b.height / 2 : vh / 2
      const R = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)) + 2
      const e = g * g * (3 - 2 * g)
      flood.current!.style.clipPath = g >= 1 ? 'none' : `circle(${(e * R).toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`
      inner.current.style.setProperty('--r', (r * r * (3 - 2 * r)).toFixed(3))
      pin.current!.style.pointerEvents = r > 0.5 ? 'auto' : 'none'

      const raw = clamp((t - rot0) / step, 0, n - 1)
      const target = drag.current ? raw : settle(raw)
      const prev = disp
      disp += (target - disp) * (1 - Math.exp(-dt * 9))
      if (Math.abs(target - disp) < 1e-4) disp = target
      const vel = (disp - prev) / Math.max(dt, 1e-3)
      const near = Math.round(raw)
      if (near !== cur) { cur = near; setI(near) }

      const mobile = vw < 760
      const S = cardSize(vw, vh)
      const H = S * 1.22
      const gap = S * 1.32
      const Rw = Math.max(S * 4.2, vw * 0.75)
      const cy = vh * (mobile ? 0.68 : 0.635) + Rw
      const cx = vw / 2
      const bend = clamp(vel * 5, -8, 8)
      const enter = r * r * (3 - 2 * r)
      cards.current.forEach((el, k) => {
        if (!el) return
        const th = ((k - disp) * gap) / Rw + (1 - enter) * 0.35
        const px = cx + Math.sin(th) * Rw
        const py = cy - Math.cos(th) * Rw
        if (Math.abs(px - cx) > vw / 2 + S * 1.2 || Math.abs(th) > 1.4) { el.style.visibility = 'hidden'; return }
        const a = 1 - Math.min(1, Math.abs(k - disp))
        const s = 1 + a * 0.08
        el.style.visibility = 'visible'
        el.style.width = `${S.toFixed(1)}px`
        el.style.height = `${H.toFixed(1)}px`
        el.style.transform = `translate3d(${(px - S / 2).toFixed(1)}px, ${(py - H / 2).toFixed(1)}px, 0) rotate(${(th * 57.2958).toFixed(2)}deg) skewX(${(-bend).toFixed(2)}deg) scale(${s.toFixed(3)})`
        el.style.zIndex = String(100 - Math.round(Math.abs(k - disp) * 10))
        el.classList.toggle('is-on', k === near)
      })
    })
  }, [n])

  useEffect(() => {
    const el = wheel.current!
    const gapPx = () => cardSize(window.innerWidth, window.innerHeight) * 1.32
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return
      drag.current = { x: e.clientX, y0: window.scrollY, moved: false, id: e.pointerId }
    }
    const move = (e: PointerEvent) => {
      const d = drag.current
      if (!d || d.id !== e.pointerId) return
      const dx = e.clientX - d.x
      if (!d.moved && Math.abs(dx) < 6) return
      if (!d.moved) { d.moved = true; el.setPointerCapture(e.pointerId); el.classList.add('is-drag') }
      const { step } = getTiming()
      const y = d.y0 - (dx / gapPx()) * step * window.innerHeight
      const l = getLenis()
      if (l) l.scrollTo(y, { immediate: true }); else window.scrollTo(0, y)
    }
    const up = (e: PointerEvent) => {
      const d = drag.current
      if (!d || d.id !== e.pointerId) return
      drag.current = null
      el.classList.remove('is-drag')
      if (d.moved) {
        const { rot0, step } = getTiming()
        const t = (window.scrollY - (ref.current!.getBoundingClientRect().top + window.scrollY)) / window.innerHeight
        goTo(Math.round((t - rot0) / step), true)
        const stop = (ev: Event) => { ev.stopPropagation(); ev.preventDefault() }
        el.addEventListener('click', stop, { capture: true, once: true })
        setTimeout(() => el.removeEventListener('click', stop, { capture: true }), 0)
      }
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  })

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const r = ref.current!.getBoundingClientRect()
      if (r.top > 1 || r.bottom < window.innerHeight - 1) return
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const q = proof.list[i]
  const nx = proof.list[Math.min(n - 1, i + 1)]
  return (
    <section className="proof" ref={ref} aria-label={proof.title}>
      <div className="proof__pin" ref={pin}>
        <div className="proof__flood" ref={flood} aria-hidden />
        <div className="proof__inner" ref={inner}>
          <p className="proof__ghost" aria-hidden>{proof.title}</p>

          <div className="proof__top wrap">
            <h2 className="proof__title">{proof.title}</h2>
            <p className="proof__cap">{proof.caption}</p>
          </div>

          <div className="proof__side proof__side--l">
            <span className="proof__big" key={`n${i}`} aria-hidden>{pad(i + 1)}</span>
            <span className="proof__small" aria-hidden>of {pad(n)}</span>
            <div className="proof__ctrl">
              <button onClick={() => go(-1)} aria-label="Previous standard" disabled={i === 0}>←</button>
              <button onClick={() => go(1)} aria-label="Next standard" disabled={i === n - 1}>→</button>
            </div>
            <p className="proof__hint">{proof.hint}</p>
            {i < n - 1 && <span className="proof__big proof__big--next" key={`nn${i}`} aria-hidden>{pad(i + 2)}</span>}
          </div>
          <div className="proof__side proof__side--r" aria-hidden>
            <span className="proof__big" key={`m${i}`}>{q.metric}</span>
            <span className="proof__small" key={`c${i}`}>{q.category} — {q.tag}</span>
            {i < n - 1 && <span className="proof__big proof__big--next" key={`nm${i}`}>{nx.metric}</span>}
          </div>

          <blockquote className="proof__quote" key={i} aria-live="polite">
            <p>{q.q}</p>
            <cite>{q.title} <span>— {q.tag}</span></cite>
          </blockquote>

          <div className="wheel" ref={wheel} role="tablist" aria-label="Craftline standards">
            {proof.list.map((x, k) => (
              <button key={k} ref={(el) => { cards.current[k] = el }} role="tab" aria-selected={k === i}
                aria-label={`${x.title}`} className="wcard" onClick={() => goTo(k)}>
                <span className="wcard__art"><BlueprintArt seed={k + 1} /></span>
                <span className="wcard__foot"><b>{pad(k + 1)}</b><span>{x.badge}</span></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
