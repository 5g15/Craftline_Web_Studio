import { useEffect, useRef, useState } from 'react'
import { showcase } from '../content'
import { useReveal } from '../lib/hooks'
import Ph from './Ph'
import SpecDisk from './SpecDisk'
import Odometer from './Odometer'

export default function Showcase() {
  const [active, setActive] = useState(0)
  const [shown, setShown] = useState(0)
  const [out, setOut] = useState(true)
  const t = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [ref, inView] = useReveal<HTMLElement>({ threshold: 0.25 })
  const n = showcase.list[shown]

  useEffect(() => {
    if (!inView) return
    showcase.list.forEach((x) => { if (x.ph.src) { const im = new Image(); im.src = x.ph.src } })
  }, [inView])

  const pick = (i: number) => {
    if (i === active) return
    setActive(i); setOut(false)
    clearTimeout(t.current)
    t.current = setTimeout(() => { setShown(i); requestAnimationFrame(() => setOut(true)) }, 420)
  }

  return (
    <section className="showcase" id="showcase" ref={ref}>
      <div className="wrap">
        <div className="showcase__head">
          <h2 className="display">{showcase.title[0]}<br />{showcase.title[1]}</h2>
        </div>

        <div className="chips" role="tablist">
          {showcase.list.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={i === active} className={`chip ${i === active ? 'is-on' : ''}`} onClick={() => pick(i)}>{x.name}</button>
          ))}
        </div>

        <div className={`niche ${out && inView ? 'is-out' : ''}`}>
          <div className="niche__stage">
            <div className="niche__disk"><SpecDisk seed={n.seed} name={n.name} /></div>
            <Ph tone={n.ph.tone} label={n.ph.label} src={n.ph.src} className="niche__img" key={n.id} />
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
