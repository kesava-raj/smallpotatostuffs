export type ProjectCategory =
  | 'All'
  | 'Architecture'
  | 'Residential'
  | 'Hospitality'
  | 'Commercial'
  | 'Lighting & Objects';

export interface Project {
  id: string;
  index: string;
  title: string;
  client: string;
  location: string;
  area: string;
  year: string;
  category: Exclude<ProjectCategory, 'All'>;
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  deliverables: string[];
  accent: string;
  accentAlt: string;
  image: string;
  pattern: 'orbit' | 'grid' | 'waves' | 'prism' | 'nodes' | 'bars';
  featuredSpan?: boolean;
}

export const CATEGORIES: ProjectCategory[] = [
  'All',
  'Architecture',
  'Residential',
  'Hospitality',
  'Commercial',
  'Lighting & Objects',
];

export const PROJECTS: Project[] = [
  {
    id: 'atelier-vera',
    index: '01',
    title: 'Atelier Véra',
    client: 'Véra Architects',
    location: 'Goa, India',
    area: '6,400 sq ft',
    year: '2026',
    category: 'Architecture',
    tagline: 'Minimalist digital monograph & floorplan archive for a coastal residence practice.',
    description:
      'An editorial portfolio built around generous negative space, crisp full-bleed elevation photography, interactive floorplan layers, and lightning-fast project indexing.',
    challenge:
      'High-resolution architectural photographs took over 9 seconds to load, causing prospective private villa clients to bounce before seeing drawings.',
    solution:
      'Built a progressive responsive image pipeline with crisp editorial typography, smooth chapter transitions, and an interactive inquiry flow tailored for private commissions.',
    metrics: [
      { label: 'Inquiry Lift', value: '+182%' },
      { label: 'Load Time', value: '0.8s' },
      { label: 'Avg. Session', value: '4m 18s' },
    ],
    stack: ['React', 'TypeScript', 'Framer Motion', 'Sanity CMS'],
    deliverables: [
      'Digital Monograph Website',
      'Interactive Floorplan Viewer',
      'CMS Project Archive',
      'Commission Inquiry Flow',
    ],
    accent: '#C88840',
    accentAlt: '#E8A860',
    image: '/images/work-vera.jpg',
    pattern: 'orbit',
    featuredSpan: true,
  },
  {
    id: 'kanso-interiors',
    index: '02',
    title: 'Kanso Interiors',
    client: 'Kanso Spatial Studio',
    location: 'Bengaluru, India',
    area: '3,850 sq ft',
    year: '2026',
    category: 'Residential',
    tagline: 'Warm Japandi lookbook & client consultation portal for bespoke homes.',
    description:
      'A calm, tactile web showcase highlighting natural travertine, pale oak millwork, and curated room transformations with room-by-room material notes.',
    challenge:
      'Their Instagram feed showcased rooms well, but high-ticket homeowners couldn’t browse material palettes, square-footage scope, or past full-home timelines.',
    solution:
      'Designed a serene magazine-style residential portfolio pairing crisp daylight imagery with expandable material specs and a guided consultation booking flow.',
    metrics: [
      { label: 'Consultations', value: '3.1x' },
      { label: 'Lighthouse', value: '99/100' },
      { label: 'Bounce Drop', value: '-44%' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'CMS'],
    deliverables: [
      'Residential Portfolio Site',
      'Material Palette Lookbook',
      'Guided Project Brief Form',
      'Mobile Optimization',
    ],
    accent: '#885020',
    accentAlt: '#C88840',
    image: '/images/work-kanso.jpg',
    pattern: 'bars',
  },
  {
    id: 'sora-pavilions',
    index: '03',
    title: 'Sora Pavilions',
    client: 'Sora Hospitality Group',
    location: 'Ubud, Bali',
    area: '14,200 sq ft',
    year: '2025',
    category: 'Hospitality',
    tagline: 'Atmospheric sanctuary website & direct suite booking flow for a courtyard spa hotel.',
    description:
      'Scroll-choreographed hospitality storytelling immersing guests in pale plaster walls, shallow aqua pools, and dappled daylight before moving cleanly into reservation selection.',
    challenge:
      'Over 70% of bookings came through high-commission OTAs because their old website felt clunky on phones and lacked visual mood.',
    solution:
      'Crafted a serene dual-theme digital flagship with instant room comparison, smooth gallery transitions, and a streamlined direct booking path.',
    metrics: [
      { label: 'Direct Bookings', value: '+74%' },
      { label: 'OTA Drop', value: '-32%' },
      { label: 'Mobile Speed', value: '97/100' },
    ],
    stack: ['React', 'Framer Motion', 'Lenis', 'Tailwind CSS'],
    deliverables: [
      'Hospitality Flagship Site',
      'Suite Gallery & Amenities',
      'Direct Booking Integration',
      'SEO & Local Schema',
    ],
    accent: '#C88840',
    accentAlt: '#F0BC7A',
    image: '/images/work-sora.jpg',
    pattern: 'waves',
  },
  {
    id: 'monolith-studio',
    index: '04',
    title: 'Monolith Studio',
    client: 'Monolith Commercial Design',
    location: 'Mumbai, India',
    area: '11,500 sq ft',
    year: '2025',
    category: 'Commercial',
    tagline: 'Editorial showcase & credentials deck for a workplace architecture studio.',
    description:
      'Clean architectural storytelling spotlighting curved plaster boardrooms, acoustic lounges, and skylight offices built for venture-backed founders and creative teams.',
    challenge:
      'Enterprise workplace RFPs required fast access to past commercial builds, team credentials, and square-footage breakdowns rather than generic agency slides.',
    solution:
      'Built a razor-sharp commercial portfolio with structured spec tables, downloadable credentials summaries, and instant project filtering by workspace typology.',
    metrics: [
      { label: 'RFP Wins', value: '+62%' },
      { label: 'Deck Downloads', value: '2.8k' },
      { label: 'Core Vitals', value: '100%' },
    ],
    stack: ['Vite', 'React', 'TypeScript', 'Tailwind CSS'],
    deliverables: [
      'Commercial Studio Website',
      'Structured Case Studies',
      'PDF Credentials Export',
      'Analytics Wiring',
    ],
    accent: '#885020',
    accentAlt: '#E8A860',
    image: '/images/work-monolith.jpg',
    pattern: 'nodes',
  },
  {
    id: 'forme-objects',
    index: '05',
    title: 'Forme Objects',
    client: 'Forme Architectural Lighting',
    location: 'Copenhagen, Denmark',
    area: 'Trade Catalog',
    year: '2026',
    category: 'Lighting & Objects',
    tagline: 'Minimalist digital showroom & IES/CAD spec library for bespoke lighting.',
    description:
      'Serene dual-theme catalog allowing architects and interior designers to inspect fixture proportions, compare finishes, download spec sheets, and request room schedules.',
    challenge:
      'Trade buyers wasted hours chasing PDF spec sheets, finish swatches, and lead times across dozens of email threads.',
    solution:
      'Created an airy gallery-grade showroom with instant finish toggles, organized spec downloads, and a one-click trade quote basket.',
    metrics: [
      { label: 'Trade Inquiries', value: '+94%' },
      { label: 'Spec Downloads', value: '12.4k' },
      { label: 'Page Weight', value: '390kb' },
    ],
    stack: ['Next.js', 'Sanity CMS', 'GSAP', 'TypeScript'],
    deliverables: [
      'Digital Showroom',
      'Trade Spec Library',
      'Quote Request Drawer',
      'Responsive UI System',
    ],
    accent: '#885020',
    accentAlt: '#E8A860',
    image: '/images/work-forme.jpg',
    pattern: 'prism',
    featuredSpan: true,
  },
  {
    id: 'casa-luma',
    index: '06',
    title: 'Casa Luma',
    client: 'Luma Living & Interiors',
    location: 'Lisbon, Portugal',
    area: '4,900 sq ft',
    year: '2025',
    category: 'Residential',
    tagline: 'Sun-drenched Mediterranean villa chronicle featuring arched plaster & terrazzo craft.',
    description:
      'An intimate architectural story following a heritage courtyard villa restoration — combining soft sunlight photography, before/after spatial notes, and artisan credits.',
    challenge:
      'Luma wanted a timeless digital archive that captured quiet light, plaster texture, and warmth without cluttering the photography with loud UI chrome.',
    solution:
      'Paired delicate Instrument Serif italic typography with frameless full-width photo bands, gentle scroll pacing, and a whisper-quiet contact drawer.',
    metrics: [
      { label: 'Press Features', value: '9' },
      { label: 'Avg. Read Time', value: '3m 54s' },
      { label: 'Lead Quality', value: '+140%' },
    ],
    stack: ['React', 'Framer Motion', 'Lenis', 'TypeScript'],
    deliverables: [
      'Villa Story Microsite',
      'Full-Bleed Gallery System',
      'Artisan Credits Index',
      'Editorial Typography Kit',
    ],
    accent: '#C88840',
    accentAlt: '#E8A860',
    image: '/images/work-casa-luma.jpg',
    pattern: 'grid',
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  timeline: string;
  deliverables: string[];
  tag: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Web Engineering & Full-Stack Apps',
    summary:
      'Production-grade React, Next.js, and TypeScript platforms architected for speed, accessibility, and effortless scaling from MVP to enterprise traffic.',
    timeline: '4 – 8 weeks',
    deliverables: [
      'Custom Frontend & APIs',
      'Database & Auth Architecture',
      'Real-Time Dashboards',
      'Automated CI/CD & Testing',
    ],
    tag: 'ARCHITECTURE',
  },
  {
    number: '02',
    title: 'Interactive 3D & WebGL Experiences',
    summary:
      'Fluid shader backgrounds, real-time 3D product configurators, and scroll-choreographed WebGL worlds engineered to stay silky smooth at 60 FPS.',
    timeline: '3 – 7 weeks',
    deliverables: [
      'Three.js & R3F Scenes',
      'Custom GLSL Shaders',
      'GLB Optimization Pipeline',
      'Scroll & Cursor Choreography',
    ],
    tag: 'WEBGL',
  },
  {
    number: '03',
    title: 'UI/UX Design & Motion Systems',
    summary:
      'Cohesive dark & light design systems, kinetic typography, micro-interactions, and clickable prototypes that give your brand an unmistakable signature.',
    timeline: '2 – 5 weeks',
    deliverables: [
      'Figma Component Libraries',
      'Dual-Theme Design Tokens',
      'Interaction Choreography',
      'Accessibility Audits',
    ],
    tag: 'DESIGN',
  },
  {
    number: '04',
    title: 'E-Commerce, SEO & Performance',
    summary:
      'Headless storefronts and marketing sites tuned to score in the 95+ Lighthouse range with crisp technical SEO, analytics, and zero-bloat shipping.',
    timeline: '2 – 6 weeks',
    deliverables: [
      'Headless Shopify Builds',
      'Core Web Vitals Tuning',
      'Structured Data & SEO',
      'Conversion Tracking',
    ],
    tag: 'GROWTH',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  outputs: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Strategy',
    duration: 'Week 1',
    description:
      'We dig into your goals, audience, technical constraints, and conversion targets — turning fuzzy ideas into a sharp architectural blueprint.',
    outputs: ['Technical Spec', 'Site Architecture', 'Motion Direction'],
  },
  {
    step: '02',
    title: 'Design & Prototyping',
    duration: 'Weeks 2 – 3',
    description:
      'High-contrast dual-theme interfaces, typography pairings, and live interactive prototypes let you feel the real motion before production code starts.',
    outputs: ['UI System', 'Interactive Prototypes', 'Shader Tests'],
  },
  {
    step: '03',
    title: 'Engineering & 3D Motion',
    duration: 'Weeks 3 – 6',
    description:
      'Clean TypeScript, modular React components, bespoke GSAP/Framer choreography, and tightly budgeted WebGL canvases built with zero shortcuts.',
    outputs: ['Production Codebase', 'CMS Setup', '60 FPS Optimization'],
  },
  {
    step: '04',
    title: 'QA, Launch & Iteration',
    duration: 'Final Week+',
    description:
      'Cross-browser testing, accessibility verification, SEO wiring, and zero-downtime deployment — plus hands-on support as your traffic scales.',
    outputs: ['Launch Deployment', 'Analytics Wiring', 'Handoff Playbook'],
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Small Potato Stuffs treated our architectural photographs like a real print monograph. Private villa inquiries jumped nearly 3x in the first quarter.',
    author: 'Elena Véra',
    role: 'Principal Architect',
    company: 'Véra Architects',
  },
  {
    quote:
      'They understand restraint. Our interiors finally breathe online with serene spacing, crisp typography, and a consultation flow homeowners actually finish.',
    author: 'Karan Mehta',
    role: 'Founder & Creative Lead',
    company: 'Kanso Spatial Studio',
  },
  {
    quote:
      'Direct suite bookings jumped 74% after launch. Every scroll transition feels calm and sunlit on mobile — just like walking into the courtyard itself.',
    author: 'Sora Lindqvist',
    role: 'Hospitality Director',
    company: 'Sora Pavilions',
  },
];

export const TECH_STACK_ROW_A = [
  'React 19',
  'Next.js',
  'TypeScript',
  'Three.js',
  'WebGL / GLSL',
  'Framer Motion',
  'GSAP',
  'Tailwind CSS',
  'Vite',
];

export const TECH_STACK_ROW_B = [
  'Node.js',
  'PostgreSQL',
  'Shopify Headless',
  'Sanity CMS',
  'Lenis Smooth Scroll',
  'Vercel Edge',
  'Cloudflare',
  'Figma Systems',
  'Core Web Vitals',
];

export const STATS = [
  { value: 48, suffix: '+', label: 'Web products shipped' },
  { value: 99, suffix: '%', label: 'Avg. Lighthouse score' },
  { value: 3.2, suffix: 'x', label: 'Avg. conversion lift', decimals: 1 },
  { value: 100, suffix: '%', label: 'Custom engineered' },
];

export interface EngagementModel {
  name: string;
  tag: string;
  price: string;
  cadence: string;
  description: string;
  points: string[];
  highlighted?: boolean;
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    name: 'Launch Site Sprint',
    tag: 'Fixed scope',
    price: '$2,500 – $6,500',
    cadence: '2 – 4 weeks',
    description:
      'Ideal for early startups, indie launches, and growing businesses needing a sharp, memorable flagship website without agency bloat.',
    points: [
      'Custom design direction & copy polish',
      'Responsive build with motion & SEO',
      'Dual-theme tokens & CMS handoff',
      '95+ Core Web Vitals verification',
    ],
  },
  {
    name: 'Interactive Web & 3D Flagship',
    tag: 'Most popular',
    price: '$6,500 – $14,000',
    cadence: '5 – 9 weeks',
    description:
      'Bespoke storytelling websites, real-time 3D/WebGL product moments, or headless e-commerce engineered to convert and endure.',
    points: [
      'Everything in Launch Site Sprint',
      'Custom shaders, WebGL or scroll choreography',
      'Headless CMS or Shopify storefront wiring',
      'Analytics, funnel events & post-launch care',
    ],
    highlighted: true,
  },
  {
    name: 'Embedded Studio Partner',
    tag: 'Monthly retainer',
    price: '$3,200 / mo',
    cadence: 'Cancel anytime',
    description:
      'Senior design-engineering support plugged straight into your Slack and GitHub for ongoing shipping, experiments, and steady growth.',
    points: [
      'Weekly design & production PRs',
      'Design system stewardship',
      'Conversion & speed experiments',
      'Direct founder-to-builder comms',
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'Do we own 100% of the source code and design files?',
    answer:
      'Yes. Everything we design in Figma and ship in GitHub transfers directly to your accounts upon completion, with clean documentation and zero lock-in.',
  },
  {
    question: 'How fast can you kick off a new project?',
    answer:
      'We take on 2–3 new builds per quarter so every client works directly with senior builders. Typical kickoff is within 1–2 weeks of signing off scope.',
  },
  {
    question: 'Can you work with our existing brand, CMS, or engineering team?',
    answer:
      'Absolutely. We regularly plug into existing Next.js, React, Shopify, Sanity, or custom API stacks and collaborate straight inside your Slack and Linear.',
  },
  {
    question: 'Will 3D or heavy animations slow down our site on mobile?',
    answer:
      'Never. We budget every animation and WebGL canvas carefully, honor prefers-reduced-motion, lazy-load heavy bundles, and target 95+ Lighthouse scores.',
  },
];

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  focus: string[];
  initials: string;
}

export const TEAM: TeamMember[] = [
  {
    name: 'Arjun Nair',
    role: 'Founder & Lead Engineer',
    bio: 'Full-stack architect obsessed with sub-second loads, crisp TypeScript systems, and tactile UI physics that never feel gimmicky.',
    focus: ['React & Next.js', 'Architecture', 'Performance'],
    initials: 'AN',
  },
  {
    name: 'Maya Patel',
    role: 'Design Director',
    bio: 'Former editorial designer bringing magazine typography, clean rhythm, and playful warmth to products built for the modern web.',
    focus: ['Typography', 'Design Systems', 'Art Direction'],
    initials: 'MP',
  },
  {
    name: 'Liam O’Connor',
    role: 'Creative Technologist',
    bio: 'Builds custom shaders, WebGL product moments, and scroll choreography tuned to stay silky smooth across laptops and phones.',
    focus: ['Three.js & GLSL', 'Motion', 'Prototyping'],
    initials: 'LO',
  },
  {
    name: 'Nadia Kim',
    role: 'Product & Strategy Lead',
    bio: 'Turns messy product requirements into focused launch roadmaps, sharp messaging, and conversion flows that actually move numbers.',
    focus: ['Discovery', 'Messaging', 'Analytics'],
    initials: 'NK',
  },
];

export const PRINCIPLES = [
  {
    index: '01',
    title: 'Small by design',
    description:
      'No bloated account layers or junior hand-offs. The people on the kickoff call are the exact people pushing commits and sweating kerning.',
  },
  {
    index: '02',
    title: 'Personality beats polish alone',
    description:
      'Clean grids are easy to fake now. We pair solid engineering with human typography, playful touches, and motion that actually feels yours.',
  },
  {
    index: '03',
    title: 'Speed is a design feature',
    description:
      'A stunning page that stutters loses the visitor. Every visual flourish ships with a strict performance budget and real mobile testing.',
  },
  {
    index: '04',
    title: 'Honest timelines, clean handoffs',
    description:
      'Weekly playable staging links, zero mystery fees, and code your internal engineers will actually enjoy inheriting six months later.',
  },
];

export const QUALITY_GATES = [
  {
    title: 'Performance & Core Web Vitals',
    metric: '95+',
    detail: 'Optimized fonts, lazy-loaded media, minimal JS bundles, and verified mobile LCP/CLS before every launch.',
  },
  {
    title: 'Accessibility & Motion Safety',
    metric: 'WCAG AA',
    detail: 'Semantic landmarks, keyboard focus paths, strong color contrast in both themes, and prefers-reduced-motion support.',
  },
  {
    title: 'Cross-Browser & Device QA',
    metric: '100%',
    detail: 'Manual checks across Chrome, Safari, Firefox, Edge, and real viewport widths from 360px phones to ultrawide monitors.',
  },
  {
    title: 'SEO & Launch Readiness',
    metric: 'Zero-gap',
    detail: 'Open Graph previews, structured metadata, redirects, sitemaps, analytics wiring, and smooth zero-downtime deployment.',
  },
];

export const POTATO_QUIPS = [
  'Freshly peeled code — zero fluff.',
  'Zero half-baked pixels shipped.',
  'Small spud, big shipping energy.',
  'Hot out of the oven — 99 Lighthouse.',
  '100% organic TypeScript.',
  'Mashed bugs, crispy builds.',
] as const;

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  badge?: string;
  price: number;
  priceLabel: string;
  cadence: string;
  timeline: string;
  weeks: number;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'tater',
    name: 'Tater',
    subtitle: 'Small bite, strong first impression',
    price: 2500,
    priceLabel: '$2,500',
    cadence: 'one-time build',
    timeline: '2 – 3 weeks',
    weeks: 2.5,
    description:
      'A crisp, fast marketing landing page or launch site tailored for early products, indie makers, and growing local brands.',
    features: [
      'Custom responsive landing page (up to 4 sections)',
      'Distinctive typography & light/dark styling',
      'Contact / lead capture form with validation',
      'Basic SEO meta, Open Graph & analytics',
      '2 rounds of focused polish revisions',
      'Full source code & deployment handoff',
    ],
  },
  {
    id: 'golden-crisp',
    name: 'Golden Crisp',
    subtitle: 'Our signature crowd-pleaser',
    badge: 'Most popular',
    price: 6500,
    priceLabel: '$6,500',
    cadence: 'one-time build',
    timeline: '4 – 6 weeks',
    weeks: 5,
    description:
      'A complete multi-page agency-grade website with bespoke motion, dedicated sub-pages, CMS wiring, and sharp editorial storytelling.',
    features: [
      'Up to 6 custom-designed pages & routing',
      'Bespoke scroll reveals & micro-interactions',
      'Light & dark dual-theme token system',
      'CMS setup (blog, case studies, or team)',
      '95+ Core Web Vitals & WCAG AA pass',
      '30-day post-launch support cushion',
    ],
    highlighted: true,
  },
  {
    id: 'loaded-spud',
    name: 'Loaded Spud',
    subtitle: 'The full works, zero shortcuts',
    badge: 'Flagship',
    price: 12500,
    priceLabel: '$12,500',
    cadence: 'starting at',
    timeline: '6 – 9 weeks',
    weeks: 7.5,
    description:
      'For ambitious launches needing custom WebGL/3D experiences, full-stack web apps, or high-converting headless e-commerce.',
    features: [
      'Unlimited modular pages & design system',
      'Custom 3D / WebGL scenes & GLSL shaders',
      'Full-stack API, auth, or Shopify headless',
      'Interactive configurators & dashboards',
      'End-to-end QA across desktop & mobile',
      '60-day priority support & iteration',
    ],
  },
];

export const RETAINER_TIERS: PricingTier[] = [
  {
    id: 'peel-care',
    name: 'Fresh Care',
    subtitle: 'Keep your site crisp & fast',
    price: 850,
    priceLabel: '$850',
    cadence: '/ month',
    timeline: 'Ongoing',
    weeks: 0,
    description:
      'Peace-of-mind maintenance, performance monitoring, small design tweaks, and content updates whenever your team needs them.',
    features: [
      'Up to 8 studio hours / month',
      'Security & dependency updates',
      'Monthly Core Web Vitals checkup',
      'Async Slack & Loom updates',
      'Cancel or pause anytime',
    ],
  },
  {
    id: 'harvest-squad',
    name: 'Harvest Squad',
    subtitle: 'Your embedded build crew',
    badge: 'Best value',
    price: 3200,
    priceLabel: '$3,200',
    cadence: '/ month',
    timeline: 'Weekly PRs',
    weeks: 0,
    description:
      'Dedicated design-engineering support plugged straight into your Slack and GitHub to ship new pages, features, and experiments every week.',
    features: [
      'Dedicated designer + developer',
      'Weekly playable staging links & PRs',
      'New landing pages & A/B experiments',
      'Design system growth & motion polish',
      'Direct founder-to-builder comms',
    ],
    highlighted: true,
  },
  {
    id: 'full-farm',
    name: 'Full Farm',
    subtitle: 'High-velocity product partner',
    price: 5800,
    priceLabel: '$5,800',
    cadence: '/ month',
    timeline: 'Priority cadence',
    weeks: 0,
    description:
      'Full cross-functional support covering product strategy, UI/UX, full-stack engineering, and interactive motion for fast-moving teams.',
    features: [
      'Product lead + designer + dev squad',
      'Simultaneous web app & marketing tracks',
      'Custom 3D/WebGL & campaign launches',
      'Priority same-day turnaround on urgent bugs',
      'Quarterly roadmap & conversion audit',
    ],
  },
];

export interface PricingAddon {
  id: string;
  label: string;
  detail: string;
  price: number;
  weeksDelta: number;
}

export const PRICING_ADDONS: PricingAddon[] = [
  {
    id: 'webgl-hero',
    label: 'Custom 3D / WebGL moment',
    detail: 'Interactive Three.js centerpiece or custom shader backdrop',
    price: 1800,
    weeksDelta: 1,
  },
  {
    id: 'cms-setup',
    label: 'Headless CMS & blog',
    detail: 'Editable case studies, posts, and team pages via Sanity or MDX',
    price: 950,
    weeksDelta: 0.5,
  },
  {
    id: 'ecommerce',
    label: 'Shopify headless storefront',
    detail: 'Custom cart drawer, product pages & sub-second checkout flow',
    price: 2400,
    weeksDelta: 1.5,
  },
  {
    id: 'brand-copy',
    label: 'Brand polish & copywriting',
    detail: 'Messaging hierarchy, crisp headlines & micro-copy overhaul',
    price: 1200,
    weeksDelta: 0.5,
  },
  {
    id: 'i18n',
    label: 'Multi-language (i18n)',
    detail: 'Localized routing, RTL-safe layouts & switcher for 2+ locales',
    price: 800,
    weeksDelta: 0.5,
  },
  {
    id: 'rush',
    label: 'Hot-oven rush delivery',
    detail: 'Dedicated priority sprint to shave ~1–2 weeks off launch date',
    price: 1100,
    weeksDelta: -1.5,
  },
];

export interface ComparisonRow {
  feature: string;
  tater: boolean | string;
  golden: boolean | string;
  loaded: boolean | string;
}

export const PRICING_COMPARISON: ComparisonRow[] = [
  { feature: 'Custom pages included', tater: '1 (4 sections)', golden: 'Up to 6', loaded: 'Unlimited' },
  { feature: 'Light & dark dual theme', tater: true, golden: true, loaded: true },
  { feature: 'Custom scroll & hover motion', tater: 'Light', golden: 'Full system', loaded: 'Bespoke + 3D' },
  { feature: 'Headless CMS integration', tater: 'Add-on', golden: true, loaded: true },
  { feature: '3D / WebGL scenes & shaders', tater: 'Add-on', golden: 'Add-on', loaded: true },
  { feature: 'Full-stack API / Auth / Store', tater: false, golden: 'Basic', loaded: true },
  { feature: 'Core Web Vitals (95+ target)', tater: true, golden: true, loaded: true },
  { feature: 'Post-launch support', tater: '7 days', golden: '30 days', loaded: '60 days' },
  { feature: '100% source code ownership', tater: true, golden: true, loaded: true },
];

export const PRICING_FAQS: FaqItem[] = [
  {
    question: 'How do payments work?',
    answer:
      'For one-time builds we split cleanly: 50% to reserve your kickoff slot and 50% right before production deployment. Monthly retainers are billed on the 1st with zero long-term lock-in.',
  },
  {
    question: 'Can we start with Tater and upgrade to Golden Crisp later?',
    answer:
      'Yes! Every build uses the exact same modular React + TypeScript foundation, so expanding a single landing page into a full multi-page site never means starting over.',
  },
  {
    question: 'Are hosting, domain, or third-party SaaS fees included?',
    answer:
      'Those stay directly in your name (e.g. Vercel, Netlify, Shopify, Sanity) so you always control billing and ownership. We help configure everything cleanly at launch.',
  },
  {
    question: 'What if our scope is somewhere between two potato sizes?',
    answer:
      'Use the "Build your own box" estimator above or send us a quick brief — we happily tailor a transparent fixed quote to match exactly what you need.',
  },
];
