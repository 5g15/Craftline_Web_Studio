// ─────────────────────────────────────────────────────────────
//  Craftline Web Studio — All site copy, niches, pricing & links.
//  Add real screenshots to public/img/ and set `src: 'img/...'`.
// ─────────────────────────────────────────────────────────────

export type Tone = 'espresso' | 'terracotta' | 'matcha' | 'slate' | 'cream' | 'studio' | 'crimson' | 'charcoal'
export interface PhSpec { tone: Tone; label: string; src?: string }
export type StatementToken = string | { img: PhSpec } | { count: number; unit: string }

export interface Niche {
  id: string
  name: string
  area: string
  loadMs: number
  hostingCost: number
  turnaroundHrs: number
  startingPrice: number
  tag: string
  text: string
  ph: PhSpec
  seed: number
}

export interface Step { n: string; title: string; ph: PhSpec; text: string }
export interface ProofCard { q: string; title: string; tag: string; category: string; metric: string; badge: string }
export interface PackageRow {
  tier: string
  name: string
  subtitle: string
  nicheId: string
  badge: string
  price: string
  highlight?: boolean
  ctaLabel: string
  whatsappText: string
}

export const brand = {
  name: 'Craftline Web Studio',
  shortName: 'Craftline',
  location: 'Bishan · Singapore',
  email: 'hello@craftlineweb.sg',
  whatsappNumber: '6580000000', // Placeholder SG number — replace when you get your business WhatsApp
  cta: 'Get a free preview',
}

export const whatsappLink = (text: string) =>
  `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(text)}`

export const nav = [
  { label: 'Why', href: '#why' },
  { label: 'Work', href: '#showcase' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
]

export const hero = {
  titleTop: 'Crafted for',
  titleBottom: 'local brands',
  body: 'Mobile-first websites for Singapore cafes, bakeries, barbershops, and studios. We build your live preview first—pay once only if you love it, with S$0/month hosting.',
  scrollHint: 'Scroll to explore',
}

export const why: {
  statement: StatementToken[]
  floatingPreview: PhSpec
  scatterIntro: string
  scatterBody: string
  photos: PhSpec[]
} = {
  statement: [
    'Great neighbourhood shops lose daily Google searchers to slow links and free banners.',
    'So we build your real site first, hosted at S$0/month, launched in',
    { count: 48, unit: 'hrs' },
    'with zero lock-in.',
  ],
  floatingPreview: { tone: 'matcha', label: 'Still Cafe · Live Preview', src: 'img/still-cafe.jpg' },
  scatterIntro: 'Built for how Singapore customers actually buy. ',
  scatterBody: 'Fast mobile load on 4G, interactive menus you can edit in Google Sheets, 1-tap WhatsApp orders, and Google Maps SEO wired cleanly from day one.',
  photos: [
    { tone: 'matcha', label: 'Kora Brews · Matcha Preview', src: 'img/niche-cafes.jpg' },
    { tone: 'crimson', label: '3D Hero Showcase', src: 'img/tunnel-3d-hero.jpg' },
    { tone: 'espresso', label: 'Mobile Menu & Search', src: 'img/tunnel-mobile-menu.jpg' },
    { tone: 'charcoal', label: '1-Tap WhatsApp Orders', src: 'img/tunnel-whatsapp-order.jpg' },
    { tone: 'terracotta', label: 'Google Sheets Self-Edit', src: 'img/tunnel-sheets-cms.jpg' },
    { tone: 'slate', label: 'Live SGT Open Badge', src: 'img/tunnel-sgt-badge.jpg' },
    { tone: 'cream', label: 'Custom Bakery Enquiry', src: 'img/tunnel-bakery-funnel.jpg' },
    { tone: 'studio', label: 'Cloudflare Edge HTTPS', src: 'img/tunnel-edge-https.jpg' },
    { tone: 'espresso', label: 'LocalBusiness Schema', src: 'img/tunnel-local-seo.jpg' },
    { tone: 'crimson', label: 'Clean Client Handoff', src: 'img/tunnel-handoff-loom.jpg' },
  ],
}

export const showcase: { title: [string, string]; list: Niche[] } = {
  title: ['Five niches', 'built to convert'],
  list: [
    {
      id: 'cafes',
      name: 'Cafes & Matcha',
      area: 'Ang Mo Kio · Bishan · Thomson',
      loadMs: 420,
      hostingCost: 0,
      turnaroundHrs: 48,
      startingPrice: 199,
      tag: 'Sample concept: Kora Brews',
      text: 'Replace watermarked Wix or Carrd links with an editorial mobile menu, interactive 3D drink or pastry hero, live Singapore Time open/closed status, and direct Google Maps routing.',
      ph: { tone: 'matcha', label: 'Cafes & Matcha · Kora Brews Concept', src: 'img/niche-cafes.jpg' },
      seed: 11,
    },
    {
      id: 'bakeries',
      name: 'Custom Bakeries',
      area: 'Sin Ming · Upper Thomson · Heartland',
      loadMs: 460,
      hostingCost: 0,
      turnaroundHrs: 48,
      startingPrice: 199,
      tag: 'Sample concept: Hearth & Crumb',
      text: 'Turn Google searchers into high-ticket custom cake and festive bake enquiries with a pre-filled WhatsApp order builder, walk-in vs. delivery pricing clarity, and an editable seasonal menu.',
      ph: { tone: 'terracotta', label: 'Custom Bakeries · Hearth & Crumb Concept', src: 'img/niche-bakeries.jpg' },
      seed: 23,
    },
    {
      id: 'barbers',
      name: 'Barbershops',
      area: 'Bishan · Chinatown · Multi-Branch',
      loadMs: 390,
      hostingCost: 0,
      turnaroundHrs: 48,
      startingPrice: 199,
      tag: 'Sample concept: Iron & Fade',
      text: 'Move beyond mobile Facebook pages with a sharp dark-mode rate card, branch switcher across all outlets, barber showcase, and one-tap WhatsApp slot booking.',
      ph: { tone: 'charcoal', label: 'Barbershops · Iron & Fade Concept', src: 'img/niche-barbers.jpg' },
      seed: 37,
    },
    {
      id: 'pets',
      name: 'Pet Groomers',
      area: 'Ang Mo Kio · Serangoon · Central SG',
      loadMs: 440,
      hostingCost: 0,
      turnaroundHrs: 48,
      startingPrice: 199,
      tag: 'Sample concept: Mochi Paws',
      text: 'Eliminate repetitive pricing DMs with a clean Small/Medium/Large grooming estimator that feeds directly into a pre-filled WhatsApp appointment request—no Wix banners, no monthly bloat.',
      ph: { tone: 'slate', label: 'Pet Groomers · Mochi Paws Concept', src: 'img/niche-pets.jpg' },
      seed: 41,
    },
    {
      id: 'florists',
      name: 'Florists & Retail',
      area: 'Tiong Bahru · Katong · Boutique',
      loadMs: 450,
      hostingCost: 0,
      turnaroundHrs: 48,
      startingPrice: 199,
      tag: 'Sample concept: Stem & Clay',
      text: 'Showcase bouquets and grand-opening stands sorted by budget and occasion, paired with 3D product previews and instant custom-order WhatsApp triggers.',
      ph: { tone: 'crimson', label: 'Florists · Stem & Clay Concept', src: 'img/niche-florists.jpg' },
      seed: 53,
    },
  ],
}

export const process: { title: string; titleEm: string; steps: Step[] } = {
  title: 'From preview to',
  titleEm: 'live launch',
  steps: [
    {
      n: '01',
      title: 'Audit your listing',
      ph: { tone: 'charcoal', label: '01 · Google Maps & conversion audit', src: 'img/process-audit.jpg' },
      text: 'We review your Google Business Profile, reviews, menu, and current link to spot every leak costing you walk-ins or direct enquiries.',
    },
    {
      n: '02',
      title: 'Free live preview',
      ph: { tone: 'terracotta', label: '02 · Real mobile preview link', src: 'img/niche-barbers.jpg' },
      text: 'Before you spend a dollar, we build a working preview site using your real shop name, address, hours, and menu so you can test it on your own phone.',
    },
    {
      n: '03',
      title: 'Refine & lock in',
      ph: { tone: 'matcha', label: '03 · Tailored polish & 3D hero', src: 'img/tunnel-3d-hero.jpg' },
      text: 'Love the preview? Confirm your tier (S$199, S$299, or S$349), send a 50% PayNow deposit, and share your photos or menu tweaks.',
    },
    {
      n: '04',
      title: 'Domain & Google Maps',
      ph: { tone: 'espresso', label: '04 · Custom domain & SEO indexing', src: 'img/tunnel-local-seo.jpg' },
      text: 'We connect your own custom domain, wire up LocalBusiness schema, submit your sitemap to Google Search Console, and update your Google Maps website button.',
    },
    {
      n: '05',
      title: 'Clean handoff',
      ph: { tone: 'crimson', label: '05 · Full ownership & 3-min Loom', src: 'img/tunnel-handoff-loom.jpg' },
      text: 'You own your domain and site outright on S$0/month Cloudflare Pages—complete with a 3-minute walkthrough video and 14 days of free post-launch bug fixes.',
    },
  ],
}

export const proof: { title: string; hint: string; caption: string; list: ProofCard[] } = {
  title: 'Built without the bloat',
  hint: 'Scroll, drag or use the arrow keys',
  caption: 'Twelve practical standards baked into every Craftline Web Studio build for Singapore businesses.',
  list: [
    { q: 'See your real website working on your phone before you pay a single dollar.', title: 'Zero-Risk Spec Preview', tag: 'S$0 upfront', category: 'Model', metric: '0%', badge: 'RISK' },
    { q: 'Static hosting on Cloudflare Pages means S$0/month hosting bills—forever.', title: 'No Monthly Retainers', tag: 'Cloudflare Pages', category: 'Hosting', metric: 'S$0', badge: 'HOSTING' },
    { q: 'Your custom .com or .sg domain stays registered in your own name with zero lock-in.', title: '100% Client Ownership', tag: 'Direct registrar', category: 'Ownership', metric: '100%', badge: 'OWNED' },
    { q: 'Every button routes straight into a pre-filled WhatsApp message so you close faster.', title: 'WhatsApp-First Funnel', tag: 'Pre-filled CTAs', category: 'Conversion', metric: '1-TAP', badge: 'WA' },
    { q: 'Update menu prices or mark items sold out from a normal Google Sheet on your phone.', title: 'Google Sheets CMS', tag: 'Tier 3 feature', category: 'Editing', metric: 'LIVE', badge: 'SHEETS' },
    { q: 'Interactive 3D hero showcases make signature bakes, drinks, and products unforgettable.', title: '3D Product Showcases', tag: 'Tier 3 feature', category: 'Visuals', metric: '3D', badge: 'HERO' },
    { q: 'Zero Wix ad banners, zero Carrd footers, and zero third-party watermarks on your brand.', title: 'Watermark-Free Brand', tag: 'Clean static HTML', category: 'Polish', metric: 'ZERO', badge: 'ADS' },
    { q: 'Exact Name, Address, Phone, and LocalBusiness schema synced to your Google Maps listing.', title: 'Singapore Local SEO', tag: 'JSON-LD + Sitemap', category: 'Search', metric: 'SEO', badge: 'MAPS' },
    { q: 'Engineered for 390px mobile screens first so thumb-scrolling customers never pinch-zoom.', title: 'Mobile-First 390px', tag: 'Sub-second paint', category: 'Speed', metric: '<1s', badge: 'FAST' },
    { q: 'Live Singapore Time (UTC+8) open/closed badge and 1-tap Copy Address with toast feedback.', title: 'Local Utility Built In', tag: 'SGT UTC+8', category: 'UX', metric: 'SGT', badge: 'LIVE' },
    { q: 'Handed over with a 3-minute Loom video and 1-page cheat sheet—no coding needed.', title: '3-Minute Training Kit', tag: 'Clean handoff', category: 'Handoff', metric: '3m', badge: 'LOOM' },
    { q: 'Fourteen days of free post-launch bug fixes, plus optional S$35 ad-hoc edits anytime.', title: 'Simple Support Terms', tag: 'No surprise invoices', category: 'Support', metric: '14d', badge: 'CARE' },
  ],
}

export const packages: { title: string; titleEm: string; rows: PackageRow[] } = {
  title: 'Simple one-time',
  titleEm: 'pricing',
  rows: [
    {
      tier: 'Tier 01',
      name: 'Heartland Launch',
      subtitle: '1-page mobile site · WhatsApp CTA · Maps & hours · S$0/mo hosting · GBP link update',
      nicheId: 'barbers',
      badge: 'Starter',
      price: 'S$199',
      ctaLabel: 'Start Tier 1',
      whatsappText: 'Hi Isaac! I saw Craftline Web Studio and would like to ask about the Tier 1 Heartland Launch (S$199) package.',
    },
    {
      tier: 'Tier 02',
      name: 'Signature Showcase',
      subtitle: 'Multi-section layout · Web3Forms enquiry · LocalBusiness SEO · Static menu · 1 revision',
      nicheId: 'bakeries',
      badge: 'Standard',
      price: 'S$299',
      ctaLabel: 'Start Tier 2',
      whatsappText: 'Hi Isaac! I would like to ask about the Tier 2 Signature Showcase (S$299) package for my business.',
    },
    {
      tier: 'Tier 03',
      name: 'Full Brand Refresh',
      subtitle: '4–5 pages · 1–2 3D showcases · Google Sheets self-edit menu · GA4 + Search Console · 2 revisions · 3-min Loom',
      nicheId: 'cafes',
      badge: 'Best Value (+S$50)',
      price: 'S$349',
      highlight: true,
      ctaLabel: 'Claim Best Value',
      whatsappText: 'Hi Isaac! I want to request a free preview for the Tier 3 Full Brand Refresh (S$349) package.',
    },
    {
      tier: 'Add-On',
      name: 'Ad-Hoc Content Edit',
      subtitle: 'Optional post-handoff menu, photo, or promo update · 3–5 business day turnaround',
      nicheId: 'pets',
      badge: 'Pay per edit',
      price: 'S$35',
      ctaLabel: 'Book edit',
      whatsappText: 'Hi Isaac! I would like to book a S$35 ad-hoc website update.',
    },
    {
      tier: 'Free',
      name: 'Spec Preview Audit',
      subtitle: 'Live interactive preview link built for your Singapore business before you decide',
      nicheId: 'florists',
      badge: 'Zero risk',
      price: 'S$0',
      ctaLabel: 'Request preview',
      whatsappText: 'Hi Isaac! Can you build a free spec preview website for my business?',
    },
  ],
}

export const closing = {
  word: 'craftline',
  phonetic: '/KRAFT-lahyn/',
  kind: 'studio',
  definition: 'Clean, fast static web engineering for local Singapore businesses—previewed free, owned outright, hosted at S$0/month.',
  title: ['Launch your site'],
  clocks: [
    { name: 'Singapore (SGT)', tz: 'Asia/Singapore' },
    { name: 'Hosting', staticText: 'S$0 / mo' },
    { name: 'Turnaround', staticText: '48 Hours' },
    { name: 'Base', staticText: 'Bishan, SG' },
  ],
  links: [
    { label: 'Why Craftline', href: '#why' },
    { label: 'Niches & Work', href: '#showcase' },
    { label: 'Process', href: '#process' },
    { label: 'Pricing', href: '#pricing' },
  ],
}
