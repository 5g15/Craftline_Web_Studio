import { useEffect, useRef, useState } from 'react'
import { showcase } from '../content'
import { useReveal } from '../lib/hooks'
import Ph from './Ph'
import SpecDisk from './SpecDisk'
import Odometer from './Odometer'

export default function Showcase() {
  const [active, setActive] = useState(0)
  const [shown, setShown] = useState(0)
  const [exiting, setExiting] = useState<number | null>(null)
  const [dir, setDir] = useState<'right' | 'left'>('right')
  const [out, setOut] = useState(true)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const touchStartX = useRef<number | null>(null)
  const [ref, inView] = useReveal<HTMLElement>({ threshold: 0.18 })
  const n = showcase.list[shown]
  const prev = exiting !== null ? showcase.list[exiting] : null

  useEffect(() => {
    if (!inView) return
    showcase.list.forEach((x) => {
      if (x.ph.src) {
        const im = new Image()
        im.src = x.ph.src
      }
    })
  }, [inView])

  useEffect(() => () => clearTimeout(timer.current), [])

  const pick = (i: number) => {
    if (i === active) return
    // Option to the right of previous => swipe current slide to the right; to the left => left
    const nextDir: 'right' | 'left' = i > active ? 'right' : 'left'
    setDir(nextDir)
    setActive(i)
    setExiting(shown)
    setShown(i)
    setOut(false)
    clearTimeout(timer.current)
    requestAnimationFrame(() => setOut(true))
    timer.current = setTimeout(() => {
      setExiting(null)
    }, 520)
  }

  return (
    <section className="showcase" id="showcase" ref={ref}>
      <div className="wrap">
        <div className="showcase__head">
          <h2 className="display">{showcase.title[0]}<br />{showcase.title[1]}</h2>
        </div>

        <div className="chips" role="tablist" aria-label="Business niches">
          {showcase.list.map((x, i) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`chip ${i === active ? 'is-on' : ''}`}
              onClick={() => pick(i)}
            >
              {x.name}
            </button>
          ))}
        </div>

        <div className={`niche ${out && inView ? 'is-out' : ''}`}>
          <div className="niche__stage">
            <div className="niche__disk"><SpecDisk seed={n.seed} name={n.name} /></div>
            <div
              className="niche__viewport"
              onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return
                const dx = e.changedTouches[0].clientX - touchStartX.current
                touchStartX.current = null
                if (Math.abs(dx) < 40) return
                if (dx < 0 && active < showcase.list.length - 1) pick(active + 1)
                else if (dx > 0 && active > 0) pick(active - 1)
              }}
            >
              {prev && (
                <Ph
                  key={`exit-${prev.id}-${dir}`}
                  tone={prev.ph.tone}
                  label={prev.ph.label}
                  src={prev.ph.src}
                  className={`niche__img is-exit-${dir}`}
                />
              )}
              <Ph
                key={`enter-${n.id}`}
                tone={n.ph.tone}
                label={n.ph.label}
                src={n.ph.src}
                className={`niche__img ${prev ? `is-enter-${dir}` : ''}`}
              />
            </div>
          </div>
          <div className="niche__info">
            <p className="niche__tag">{n.tag}</p>
            <h3 className="niche__name">{n.name}</h3>
            <p className="niche__text">{n.text}</p>
            <dl className="niche__stats">
              <div><dt>Target load (ms)</dt><dd><Odometer value={n.loadMs} active={inView} /></dd></div>
              <div className="is-sage"><dt>Hosting (S$/mo)</dt><dd><Odometer value={n.hostingCost} active={inView} /></dd></div>
              <div><dt>Launch (hrs)</dt><dd><Odometer value={n.turnaroundHrs} active={inView} /></dd></div>
              <div><dt>From (S$)</dt><dd><Odometer value={n.startingPrice} active={inView} /></dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
