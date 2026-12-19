import { useEffect, useState } from 'react'
import Digits from './Digits'
import Segmented, { type PricingMode } from './Segmented'
import './pricing-board.css'

interface Plan {
  id: string
  name: string
  accent: 'slate' | 'coral' | 'sage'
  featured?: boolean
  badge?: string
  subtitle: string
  fullPrice: string
  fullNote: string
  depositPrice: string
  depositNote: string
  features: string[]
  ctaLabel: string
  whatsappText: string
}

const WHATSAPP_NUMBER = '6580000000'
const waHref = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

const PLANS: Plan[] = [
  {
    id: 'heartland-launch',
    name: 'Heartland Launch',
    accent: 'slate',
    subtitle: 'For solo shops, bakeries & neighbourhood stalls',
    fullPrice: '199',
    fullNote: 'one-time · S$0/mo hosting',
    depositPrice: '99.50',
    depositNote: '50% PayNow deposit · S$99.50 on launch',
    features: [
      '1-page mobile-first site',
      '1-tap WhatsApp & Google Maps CTA',
      'S$0/mo Cloudflare Pages hosting',
      'Google Business Profile link update',
      '14 days free post-launch bug fixes',
    ],
    ctaLabel: 'Request free preview',
    whatsappText:
      'Hi Isaac! I saw Craftline Web Studio and would like a free preview for the Heartland Launch (S$199) package.',
  },
  {
    id: 'signature-showcase',
    name: 'Signature Showcase',
    accent: 'coral',
    subtitle: 'For growing cafes, salons & service brands',
    fullPrice: '299',
    fullNote: 'one-time · S$0/mo hosting',
    depositPrice: '149.50',
    depositNote: '50% PayNow deposit · S$149.50 on launch',
    features: [
      'Multi-section custom layout',
      'LocalBusiness JSON-LD local SEO',
      'Static menu or service catalogue',
      'Enquiry form + WhatsApp routing',
      '1 round of design revisions',
    ],
    ctaLabel: 'Request free preview',
    whatsappText:
      'Hi Isaac! I would like to request a free preview for the Signature Showcase (S$299) package.',
  },
  {
    id: 'full-brand-refresh',
    name: 'Full Brand Refresh',
    accent: 'sage',
    featured: true,
    badge: 'best value',
    subtitle: 'For flagship local brands ready to stand out',
    fullPrice: '349',
    fullNote: 'one-time · +S$50 over Showcase',
    depositPrice: '174.50',
    depositNote: '50% PayNow deposit · S$174.50 on launch',
    features: [
      '4–5 pages + 1–2 interactive 3D showcases',
      'Google Sheets self-editable menu & prices',
      'GA4 analytics + Search Console setup',
      '2 revision rounds + 3-min Loom training kit',
      'S$0/mo hosting · optional S$35 ad-hoc edits',
    ],
    ctaLabel: 'Start free preview',
    whatsappText:
      'Hi Isaac! I want to start a free preview for the Full Brand Refresh (S$349 — best value) package.',
  },
]

function CheckIcon() {
  return (
    <svg
      className="cl-pricing-check"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.5 8.5L6.5 11.5L12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function PricingBoard() {
  const [mode, setMode] = useState<PricingMode>('full')
  const [reprintKey, setReprintKey] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const handleModeChange = (next: PricingMode) => {
    if (next === mode) return
    setMode(next)
    setReprintKey((k) => k + 1)
  }

  return (
    <section className="cl-pricing" id="pricing" aria-labelledby="cl-pricing-heading">
      <div className="cl-pricing-wrap">
        <div className="cl-pricing-head">
          <div className="cl-pricing-title-group">
            <span className="cl-pricing-eyebrow">Transparent Pricing · SGD</span>
            <h2 className="cl-pricing-title" id="cl-pricing-heading">
              Simple one-time <em>pricing</em>
            </h2>
            <p className="cl-pricing-subtitle">
              One-time fee. Zero monthly hosting or retainer charges. Pay 50% via PayNow only after you love your free preview.
            </p>
          </div>
          <Segmented mode={mode} onChange={handleModeChange} />
        </div>

        <div className="cl-pricing-grid">
          {PLANS.map((plan) => {
            const price = mode === 'full' ? plan.fullPrice : plan.depositPrice
            const note = mode === 'full' ? plan.fullNote : plan.depositNote
            return (
              <article
                key={plan.id}
                className={`cl-pricing-card cl-pricing-card--${plan.accent}`}
              >
                <div className="cl-pricing-card-top">
                  <h3 className="cl-pricing-name">{plan.name}</h3>
                  {plan.badge && (
                    <span className="cl-pricing-badge">
                      <i className="cl-pricing-badge-dot" aria-hidden="true" />
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p className="cl-pricing-desc">{plan.subtitle}</p>

                <div className="cl-pricing-price-block">
                  <div className="cl-pricing-price">
                    <span className="cl-pricing-currency">S$</span>
                    <Digits value={price} reducedMotion={reducedMotion} />
                  </div>
                  <p className="cl-pricing-note">
                    <span
                      key={`${reprintKey}-${plan.id}-note`}
                      className={reprintKey > 0 && !reducedMotion ? 'cl-reprint' : undefined}
                    >
                      {note}
                    </span>
                  </p>
                </div>

                <ul className="cl-pricing-features">
                  {plan.features.map((feat, idx) => (
                    <li key={feat} className="cl-pricing-feature">
                      <CheckIcon />
                      <span
                        key={`${reprintKey}-${plan.id}-f-${idx}`}
                        className={reprintKey > 0 && !reducedMotion ? 'cl-reprint' : undefined}
                        style={
                          reprintKey > 0 && !reducedMotion
                            ? { animationDelay: `${(idx + 1) * 40}ms` }
                            : undefined
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={waHref(plan.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`cl-pricing-cta ${plan.featured ? 'cl-pricing-cta--primary' : ''}`}
                >
                  {plan.ctaLabel} <span aria-hidden="true">→</span>
                </a>
              </article>
            )
          })}
        </div>

        <div className="cl-pricing-foot">
          <p>
            S$0/mo static hosting on Cloudflare Pages (free SSL included). Custom domains (e.g. yourbrand.com, ~S$15/yr) are registered and owned 100% directly by you—or launch free on a .pages.dev link.
          </p>
          <p>
            Every build includes 14 days of free post-launch bug fixes. Need future updates? Optional S$35 ad-hoc edits (3–5 business days) — never a monthly retainer.
          </p>
        </div>
      </div>
    </section>
  )
}
