import { useEffect, useRef, useState } from 'react'
import './GummyCta.css'

interface GummyCtaProps {
  idleLabel?: string
  doneLabel?: string
  href: string
}

// Button geometry inside a padded local Canvas 2D stage (CSS px)
const SW = 560
const SH = 260
const BX = SW / 2
const BY = SH / 2
const BW = 320
const BH = 78
const BR = 39
const DPR = 2
const NP = 200
const RUN = 3.2

// Exact Tactile enamel palette from the spec
const ORANGE = [255, 106, 31] as const
const TOP = '#FF9A52'
const MID = '#FF6A1F'
const LOW = '#E2500F'
const BOT = '#C8430A'
const DEEP = '90,25,0'
const WELL = '#141416'
const INK = '#FFFFFF'
const FONT = '600 18px "Inter Variable", system-ui, sans-serif'

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const seg = (t: number, a: number, d: number) => cl((t - a) / d)
const lerp = (a: number, b: number, u: number) => a + (b - a) * u
const eo = (x: number) => 1 - Math.pow(1 - x, 3)

const PP: [number, number, number, number][] = []
for (let i = 0; i < NP; i++) {
  const u = i / NP
  const L = 2 * (BW - 2 * BR) + 2 * Math.PI * BR
  let d = u * L
  let x: number, y: number, nx: number, ny: number
  const a = BW / 2 - BR
  if (d < 2 * a) {
    x = -a + d; y = -BR; nx = 0; ny = -1
  } else if ((d -= 2 * a) < Math.PI * BR) {
    const t = d / BR - Math.PI / 2
    x = a + Math.cos(t) * BR; y = Math.sin(t) * BR; nx = Math.cos(t); ny = Math.sin(t)
  } else if ((d -= Math.PI * BR) < 2 * a) {
    x = a - d; y = BR; nx = 0; ny = 1
  } else {
    d -= 2 * a
    const t = Math.PI / 2 + d / BR
    x = -a + Math.cos(t) * BR; y = Math.sin(t) * BR; nx = Math.cos(t); ny = Math.sin(t)
  }
  PP.push([x, y, nx, ny])
}

type Jelly = {
  o: Float32Array
  v: Float32Array
  bx: number
  by: number
  bvx: number
  bvy: number
  q: number
  qv: number
}

function jNew(): Jelly {
  return { o: new Float32Array(NP), v: new Float32Array(NP), bx: 0, by: 0, bvx: 0, bvy: 0, q: 0, qv: 0 }
}

function jStep(J: Jelly, dt: number, cx: number, cy: number, h: number) {
  const tx = h * cl((cx - BX) * 0.1, -24, 24)
  const ty = h * cl((cy - BY) * 0.14, -12, 12)
  J.bvx += (150 * (tx - J.bx) - 10 * J.bvx) * dt
  J.bvy += (150 * (ty - J.by) - 10 * J.bvy) * dt
  J.bx += J.bvx * dt
  J.by += J.bvy * dt
  J.qv += (-160 * J.q - 5.5 * J.qv) * dt
  J.q += J.qv * dt
  const o = J.o
  const v = J.v
  for (let i = 0; i < NP; i++) {
    const [x, y] = PP[i]
    const X = BX + J.bx + x
    const Y = BY + J.by + y
    const d2 = (X - cx) ** 2 + (Y - cy) ** 2
    const tg = h * 15 * Math.exp(-d2 / (2 * 90 * 90))
    const lap = o[(i + 1) % NP] + o[(i + NP - 1) % NP] - 2 * o[i]
    v[i] += (220 * (tg - o[i]) - 7 * v[i] + 900 * lap) * dt
  }
  for (let i = 0; i < NP; i++) o[i] += v[i] * dt
}

function jPress(J: Jelly, px: number, py: number) {
  J.qv -= 3.4
  for (let i = 0; i < NP; i++) {
    const [x, y] = PP[i]
    const d = Math.hypot(BX + x - px, BY + y - py)
    J.v[i] += -160 * Math.exp((-d * d) / (2 * 110 * 110)) + 40 * Math.sin(i * 0.25)
  }
}

function sdPill(px: number, py: number) {
  const qx = Math.abs(px - BX) - (BW / 2 - BR)
  const qy = Math.abs(py - BY) - (BH / 2 - BR)
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - BR
}

function pill(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath()
  c.roundRect(x - w / 2, y - h / 2, w, h, r)
}

function drawCheck(c: CanvasRenderingContext2D, x: number, y: number, s: number, col: string, lw: number, p = 1) {
  c.strokeStyle = col
  c.lineWidth = lw
  c.lineCap = 'round'
  c.lineJoin = 'round'
  c.beginPath()
  const P: [number, number][] = [
    [x - s * 0.5, y],
    [x - s * 0.15, y + s * 0.36],
    [x + s * 0.55, y - s * 0.4],
  ]
  const L1 = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1])
  const L2 = Math.hypot(P[2][0] - P[1][0], P[2][1] - P[1][1])
  const Lt = (L1 + L2) * p
  c.moveTo(...P[0])
  if (Lt <= L1) {
    c.lineTo(lerp(P[0][0], P[1][0], Lt / L1), lerp(P[0][1], P[1][1], Lt / L1))
  } else {
    c.lineTo(...P[1])
    const u = (Lt - L1) / L2
    c.lineTo(lerp(P[1][0], P[2][0], u), lerp(P[1][1], P[2][1], u))
  }
  c.stroke()
}

function drawLabel(c: CanvasRenderingContext2D, txt: string, x: number, y: number, a = 1) {
  c.globalAlpha = a
  c.font = FONT
  c.fillStyle = INK
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillText(txt, x, y)
  c.globalAlpha = 1
}

function swapLabel(c: CanvasRenderingContext2D, idle: string, done: string, e: number, am = 1) {
  const u = eo(seg(e, 0.25, 0.38))
  if (u < 1 && am > 0.001) drawLabel(c, idle, BX, BY - 12 * u, (1 - u) * am)
  if (u > 0 && am > 0.001) {
    c.save()
    c.font = FONT
    const tw = c.measureText(done).width
    const w = tw + 28
    const x0 = BX - w / 2
    c.restore()
    c.save()
    c.translate(0, 12 * (1 - u))
    c.globalAlpha = u * am
    drawCheck(c, x0 + 9, BY, 16, INK, 2.4, eo(seg(e, 0.4, 0.38)))
    c.globalAlpha = u * am
    c.font = FONT
    c.fillStyle = INK
    c.textAlign = 'left'
    c.textBaseline = 'middle'
    c.fillText(done, x0 + 26, BY)
    c.restore()
  }
}

export default function GummyCta({
  idleLabel = 'Get a free preview',
  doneLabel = 'Opening WhatsApp',
  href,
}: GummyCtaProps) {
  const cv = useRef<HTMLCanvasElement>(null)
  const [done, setDone] = useState(false)
  const pressRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    const c = cv.current!
    const X = c.getContext('2d')!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const J = jNew()
    const L = { cx: BX, cy: -200, h: 0, pressT: -9 }
    let raf = 0
    let last = performance.now() / 1000
    let openTimer = 0
    let resetTimer = 0

    const triggerPress = (x: number, y: number) => {
      const n = performance.now() / 1000
      if (n - L.pressT <= RUN) return
      L.pressT = n
      if (!reduced) jPress(J, x, y)
      setDone(true)
      window.clearTimeout(openTimer)
      window.clearTimeout(resetTimer)
      openTimer = window.setTimeout(() => {
        window.open(href, '_blank', 'noopener,noreferrer')
      }, reduced ? 0 : 420)
      resetTimer = window.setTimeout(() => setDone(false), RUN * 1000)
    }
    pressRef.current = () => triggerPress(BX + 20, BY + 4)

    const drawFrame = (n: number) => {
      const dt = Math.min(0.05, n - last)
      last = n
      const target = cl(1 - sdPill(L.cx, L.cy) / 50)
      L.h += (target - L.h) * (1 - Math.exp(-dt * 9))
      const e = n - L.pressT < RUN ? n - L.pressT : -1

      if (!reduced) {
        let k = Math.round(dt * 240)
        while (k-- > 0) jStep(J, 1 / 240, L.cx, L.cy, L.h)
      }

      X.setTransform(DPR, 0, 0, DPR, 0, 0)
      X.clearRect(0, 0, SW, SH)

      const sx = 1 - J.q * 0.55
      const sy = 1 + J.q

      // Sunk well
      X.save()
      pill(X, BX, BY, BW + 32, BH + 32, BR + 16)
      X.fillStyle = WELL
      X.shadowColor = 'rgba(255,255,255,.09)'
      X.shadowOffsetY = 1.5
      X.fill()
      X.restore()

      X.save()
      pill(X, BX, BY, BW + 32, BH + 32, BR + 16)
      X.clip()
      X.filter = 'blur(6px)'
      X.strokeStyle = 'rgba(0,0,0,.9)'
      X.lineWidth = 14
      X.translate(0, 6)
      pill(X, BX, BY, BW + 32, BH + 32, BR + 16)
      X.stroke()
      X.restore()
      X.filter = 'none'

      // Three expanding orange press rings
      if (e >= 0) {
        for (let k = 0; k < 3; k++) {
          const u = e - k * 0.16
          if (u < 0 || u > 1.35) continue
          const g = eo(cl(u / 1.35))
          pill(X, BX + J.bx, BY + J.by, BW + g * 190, BH + g * 115, BR + g * 58)
          X.strokeStyle = `rgba(${ORANGE},${0.42 * (1 - g)})`
          X.lineWidth = 1.5
          X.stroke()
        }
      }

      // Faint warm orange glow spilling around the button
      const hg = X.createRadialGradient(BX + J.bx, BY + J.by + 16, 20, BX + J.bx, BY + J.by + 16, 220)
      hg.addColorStop(0, `rgba(${ORANGE},${0.16 + 0.12 * L.h})`)
      hg.addColorStop(1, `rgba(${ORANGE},0)`)
      X.fillStyle = hg
      X.fillRect(0, 0, SW, SH)

      // 200-point spring-deformed outline
      const path = new Path2D()
      PP.forEach(([x, y, nx, ny], i) => {
        const px = BX + J.bx + x * sx + nx * J.o[i]
        const py = BY + J.by + y * sy + ny * J.o[i]
        if (i) path.lineTo(px, py)
        else path.moveTo(px, py)
      })
      path.closePath()

      // Contact shadow inside well
      X.save()
      X.shadowColor = 'rgba(0,0,0,.75)'
      X.shadowBlur = 16
      X.shadowOffsetY = 8
      X.fillStyle = BOT
      X.fill(path)
      X.restore()

      // Orange enamel radial fill lit from top-left
      const fg = X.createRadialGradient(
        BX + J.bx - BW * 0.22,
        BY + J.by - BH * 0.45,
        10,
        BX + J.bx - BW * 0.1,
        BY + J.by,
        BW * 0.72
      )
      fg.addColorStop(0, TOP)
      fg.addColorStop(0.42, MID)
      fg.addColorStop(0.8, LOW)
      fg.addColorStop(1, BOT)
      X.fillStyle = fg
      X.fill(path)

      X.save()
      X.clip(path)
      // Bottom core depth
      const bs = X.createLinearGradient(0, BY + J.by - 8, 0, BY + J.by + (BH / 2) * sy)
      bs.addColorStop(0, `rgba(${DEEP},0)`)
      bs.addColorStop(1, `rgba(${DEEP},.36)`)
      X.fillStyle = bs
      X.fillRect(BX - 260, BY - 100, 520, 220)

      // Bottom inset stroke & top warm light rim
      X.filter = 'blur(3px)'
      X.strokeStyle = 'rgba(60,10,0,.4)'
      X.lineWidth = 8
      X.save(); X.translate(0, -4); X.stroke(path); X.restore()
      X.filter = 'blur(4px)'
      X.strokeStyle = 'rgba(255,220,190,.55)'
      X.lineWidth = 9
      X.save(); X.translate(0, 4); X.stroke(path); X.restore()
      X.filter = 'none'

      // Sliding warm sheen ellipse
      const lx = BX + J.bx - BW * 0.2 + (L.cx - BX) * 0.08 * L.h
      const ly = BY + J.by - BH * sy * 0.27
      X.filter = 'blur(5px)'
      X.fillStyle = `rgba(255,236,215,${0.34 + 0.2 * L.h})`
      X.beginPath()
      X.ellipse(lx, ly, 62 * sx, 8 * sy, 0, 0, Math.PI * 2)
      X.fill()
      X.filter = 'none'

      // Cursor glow inside body
      const sh = X.createRadialGradient(L.cx, L.cy, 0, L.cx, L.cy, 130)
      sh.addColorStop(0, `rgba(255,225,190,${0.22 * L.h})`)
      sh.addColorStop(1, 'rgba(255,225,190,0)')
      X.fillStyle = sh
      X.fillRect(BX - 260, BY - 130, 520, 260)
      X.restore()

      // Label swap
      X.save()
      X.translate(BX + J.bx * 0.9, BY + J.by * 0.9)
      X.scale(1 - J.q * 0.3, 1 + J.q * 0.5)
      X.translate(-BX, -BY)
      if (e > 2.5) {
        const u = eo(seg(e, 2.5, 0.45))
        drawLabel(X, idleLabel, BX, BY + 12 * (1 - u), u)
        X.save()
        X.translate(0, -12 * u)
        swapLabel(X, idleLabel, doneLabel, 9, 1 - u)
        X.restore()
      } else {
        swapLabel(X, idleLabel, doneLabel, e < 0 ? -1 : e)
      }
      X.restore()
    }

    const loop = () => {
      drawFrame(performance.now() / 1000)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const toStage = (ev: PointerEvent) => {
      const r = c.getBoundingClientRect()
      return [((ev.clientX - r.left) / r.width) * SW, ((ev.clientY - r.top) / r.height) * SH] as const
    }
    const onMove = (ev: PointerEvent) => {
      const [x, y] = toStage(ev)
      L.cx = x
      L.cy = y
      c.style.cursor = sdPill(x, y) < 0 ? 'pointer' : 'default'
    }
    const onLeave = () => {
      L.cy = -200
    }
    const onDown = (ev: PointerEvent) => {
      const [x, y] = toStage(ev)
      L.cx = x
      L.cy = y
      if (sdPill(x, y) < 0) triggerPress(x, y)
    }

    c.addEventListener('pointermove', onMove)
    c.addEventListener('pointerleave', onLeave)
    c.addEventListener('pointerdown', onDown)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(openTimer)
      window.clearTimeout(resetTimer)
      c.removeEventListener('pointermove', onMove)
      c.removeEventListener('pointerleave', onLeave)
      c.removeEventListener('pointerdown', onDown)
    }
  }, [href, idleLabel, doneLabel])

  return (
    <div className="gcta">
      <canvas className="gcta__cv" ref={cv} width={SW * DPR} height={SH * DPR} aria-hidden="true" />
      <button
        type="button"
        className="gcta__btn"
        onClick={() => pressRef.current?.()}
        aria-label={done ? doneLabel : `${idleLabel} on WhatsApp`}
      >
        {done ? doneLabel : idleLabel}
      </button>
      <span className="gcta__sr" aria-live="polite">
        {done ? doneLabel : ''}
      </span>
    </div>
  )
}
