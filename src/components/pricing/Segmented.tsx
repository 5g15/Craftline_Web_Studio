import type { KeyboardEvent } from 'react'

export type PricingMode = 'full' | 'deposit'

interface SegmentedProps {
  mode: PricingMode
  onChange: (mode: PricingMode) => void
}

const OPTIONS: { id: PricingMode; label: string; sub?: string }[] = [
  { id: 'full', label: 'Full One-Time' },
  { id: 'deposit', label: '50% Deposit', sub: 'PayNow' },
]

export default function Segmented({ mode, onChange }: SegmentedProps) {
  const activeIdx = mode === 'full' ? 0 : 1

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      onChange(mode === 'full' ? 'deposit' : 'full')
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      onChange(mode === 'deposit' ? 'full' : 'deposit')
    } else if (e.key === 'Home') {
      e.preventDefault()
      onChange('full')
    } else if (e.key === 'End') {
      e.preventDefault()
      onChange('deposit')
    }
  }

  return (
    <div
      className="cl-pricing-seg"
      role="tablist"
      aria-label="Payment mode"
      onKeyDown={handleKeyDown}
    >
      <span
        className="cl-pricing-seg-thumb"
        aria-hidden="true"
        style={{ transform: `translateX(${activeIdx * 100}%)` }}
      />
      {OPTIONS.map((opt) => {
        const selected = opt.id === mode
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            id={`cl-pricing-tab-${opt.id}`}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            className={`cl-pricing-seg-btn ${selected ? 'is-active' : ''}`}
            onClick={() => onChange(opt.id)}
          >
            <span>{opt.label}</span>
            {opt.sub && <em className="cl-pricing-seg-sub">{opt.sub}</em>}
          </button>
        )
      })}
    </div>
  )
}
