import { useEffect, useRef, useState } from 'react'
import { process } from '../content'
import { onFrame } from '../lib/ticker'
import Ph from './Ph'

export default function Process() {
  const [active, setActive] = useState(0)
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    let cur = 0
    return onFrame(() => {
      const box = list.current?.getBoundingClientRect()
      if (!box || box.bottom < -200 || box.top > window.innerHeight + 200) return
      const items = list.current!.querySelectorAll('.step')
      const mid = window.innerHeight * 0.5
      let best = 0, bd = 1e9
      items.forEach((el, i) => { const r = el.getBoundingClientRect(); const d = Math.abs(r.top + r.height / 2 - mid); if (d < bd) { bd = d; best = i } })
      if (best !== cur) { cur = best; setActive(best) }
    })
  }, [])

  return (
    <section className="process" id="process">
      <div className="wrap process__grid">
        <div className="process__left">
          <div className="process__sticky">
            <h2 className="display display--sm">{process.title} <em>{process.titleEm}</em></h2>
            <div className="shot">
              {process.steps.map((s, i) => (
                <Ph key={s.n} tone={s.ph.tone} label={s.ph.label} src={s.ph.src}
                  className={`shot__img ${i === active ? 'is-on' : ''} ${i < active ? 'is-past' : ''}`} />
              ))}
              <span className="shot__n">{process.steps[active].n}</span>
              <i className="br br--tl" /><i className="br br--tr" /><i className="br br--bl" /><i className="br br--br" />
            </div>
          </div>
        </div>

        <ol className="process__list" ref={list}>
          {process.steps.map((s, i) => (
            <li key={s.n} className={`step ${i === active ? 'is-on' : ''}`}>
              <span className="step__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <Ph tone={s.ph.tone} label={s.ph.label} src={s.ph.src} className="step__img" />
              <i className="br br--tl" /><i className="br br--tr" /><i className="br br--bl" /><i className="br br--br" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
