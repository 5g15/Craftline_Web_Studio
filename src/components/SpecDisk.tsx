import { useMemo } from 'react'
import { rng } from '../lib/rng'

interface Node { x: number; y: number; s: number }

export default function SpecDisk({ seed = 1, name = '' }: { seed?: number; name?: string }) {
  const { nodes, lines } = useMemo(() => {
    const r = rng(seed)
    const nodes: Node[] = []
    while (nodes.length < 160) {
      const a = r() * Math.PI * 2, d = 48 + Math.sqrt(r()) * 140
      nodes.push({ x: 200 + Math.cos(a) * d, y: 200 + Math.sin(a) * d, s: Math.pow(r(), 4) * 2.4 + 0.5 })
    }
    const key = nodes.filter((n) => n.s > 1.2)
    const lines: string[] = []
    for (let c = 0; c < 6 && key.length; c++) {
      let cur = key.splice(Math.floor(r() * key.length), 1)[0]
      const pts = [cur]
      for (let k = 0; k < 3 + Math.floor(r() * 3); k++) {
        let best = -1, bd = 1e9
        key.forEach((b, j) => { const d = Math.hypot(b.x - cur.x, b.y - cur.y); if (d < bd && d < 95) { bd = d; best = j } })
        if (best < 0) break
        cur = key.splice(best, 1)[0]; pts.push(cur)
      }
      if (pts.length > 1) lines.push(pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '))
    }
    return { nodes, lines }
  }, [seed])

  const id = `spec-${seed}`
  return (
    <svg className="disk" viewBox="0 0 400 400" aria-hidden>
      <defs>
        <radialGradient id={`${id}-g`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#2a0c09" /><stop offset="1" stopColor="#090404" />
        </radialGradient>
        <path id={`${id}-p`} d="M200,200 m-30,0 a30,30 0 1,1 60,0 a30,30 0 1,1 -60,0" />
      </defs>
      <circle cx="200" cy="200" r="198" fill={`url(#${id}-g)`} />
      {Array.from({ length: 20 }, (_, i) => <circle key={i} cx="200" cy="200" r={52 + i * 7.2} className="disk__groove" />)}
      <circle cx="200" cy="200" r="120" className="disk__ring" />
      {lines.map((l, i) => <polyline key={i} points={l} className="disk__line" />)}
      {nodes.map((n, i) => <circle key={i} cx={n.x} cy={n.y} r={n.s} className="disk__dot" />)}
      <circle cx="200" cy="200" r="42" className="disk__label" />
      <text className="disk__text"><textPath href={`#${id}-p`} startOffset="0">{`${name.toUpperCase()} · CRAFTLINE · `}</textPath></text>
      <circle cx="200" cy="200" r="4" fill="#090404" />
    </svg>
  )
}
