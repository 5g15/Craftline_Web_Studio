import { useEffect, useRef, useState } from 'react'

interface DigitsProps {
  value: string
  reducedMotion: boolean
}

export default function Digits({ value, reducedMotion }: DigitsProps) {
  const [display, setDisplay] = useState(value)
  const prevRef = useRef(value)

  useEffect(() => {
    if (reducedMotion || value === prevRef.current) {
      prevRef.current = value
      setDisplay(value)
      return
    }

    prevRef.current = value
    const targetChars = value.split('')
    const timers: number[] = []
    const working = targetChars.map((ch) => (/\d/.test(ch) ? ch : ch))
    let cancelled = false

    let digitIndex = 0
    targetChars.forEach((ch, idx) => {
      if (!/\d/.test(ch)) return
      const targetNum = Number(ch)
      const steps = 4 + (digitIndex % 3) // 4, 5, or 6 stepped digits
      const startDelay = digitIndex * 45
      digitIndex += 1

      for (let s = 1; s <= steps; s += 1) {
        const timerId = window.setTimeout(() => {
          if (cancelled) return
          if (s === steps) {
            working[idx] = ch
          } else {
            const roll = (targetNum + (steps - s) * 3 + idx) % 10
            working[idx] = String(roll)
          }
          setDisplay(working.join(''))
        }, startDelay + s * 36)
        timers.push(timerId)
      }
    })

    // Ensure non-digit layout stays synced immediately if length changed (e.g. 199 -> 99.50)
    setDisplay((curr) => (curr.length === value.length ? curr : working.join('')))

    return () => {
      cancelled = true
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [value, reducedMotion])

  return (
    <span className="cl-pricing-digits" aria-label={value}>
      {display.split('').map((ch, i) => (
        <span
          key={i}
          className={/\d/.test(ch) ? 'cl-pricing-digit' : 'cl-pricing-sep'}
          aria-hidden="true"
        >
          {ch}
        </span>
      ))}
    </span>
  )
}
