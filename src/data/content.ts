export type ProjectCategory =
  | 'All'
  | 'Web Apps'
  | '3D / WebGL'
  | 'E-Commerce'
  | 'Brand Sites';

export interface Project {
  id: string;
  index: string;
  title: string;
  client: string;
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
  '3D / WebGL',
  'Web Apps',
  'E-Commerce',
  'Brand Sites',
];

export const PROJECTS: Project[] = [
  {
    id: 'kestrel-avionics',
    index: '01',
    title: 'Kestrel Avionics',
    client: 'Kestrel Aero Systems',
    year: '2026',
    category: '3D / WebGL',
    tagline: 'Real-time 3D propulsion configurator & product launch site.',
    description:
      'An interactive WebGL launch experience letting aerospace engineers orbit, inspect, and toggle cutaway layers of next-gen electric turbine modules right in the browser.',
    challenge:
      'Complex CAD models stalled mobile browsers and made their flagship hardware launch feel slow and inaccessible.',
    solution:
      'We re-engineered the geometry pipeline with progressive GLB streaming, custom phantom-blue rim shaders, and scroll-synchronized camera paths running at a locked 60 FPS.',
    metrics: [
      { label: 'Frame Rate', value: '60 FPS' },
      { label: 'Lead Lift', value: '+214%' },
      { label: 'Avg. Session', value: '4m 32s' },
    ],
    stack: ['React', 'Three.js', 'R3F', 'GLSL', 'TypeScript', 'GSAP'],
    deliverables: [
      'Interactive 3D Product Viewer',
      'Marketing Launch Site',
      'Shader Library',
      'Performance Optimization',
    ],
    accent: '#0891B2',
    accentAlt: '#22D3EE',
    image: '/images/work-kestrel.jpg',
    pattern: 'orbit',
    featuredSpan: true,
  },
  {
    id: 'meridian-pay',
    index: '02',
    title: 'Meridian Treasury',
    client: 'Meridian Financial',
    year: '2026',
    category: 'Web Apps',
    tagline: 'Real-time multi-currency cashflow cockpit for modern CFOs.',
    description:
      'High-density web application with instant filtering, keyboard-first workflows, live FX charts, and fluid state transitions across dark and light workspaces.',
    challenge:
      'Legacy reporting dashboards took 8+ seconds to load and forced finance teams to export spreadsheets for every forecast.',
    solution:
      'Built a streaming React + TypeScript architecture with optimistic updates, virtualized ledgers, and custom motion primitives that keep financial clarity effortless.',
    metrics: [
      { label: 'Time to Interactive', value: '0.9s' },
      { label: 'Lighthouse', value: '99/100' },
      { label: 'Adoption Rate', value: '92%' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'PostgreSQL'],
    deliverables: [
      'Full-Stack Web App',
      'Design System',
      'Keyboard Command Palette',
      'API Architecture',
    ],
    accent: '#0E7490',
    accentAlt: '#06B6D4',
    image: '/images/work-meridian.jpg',
    pattern: 'bars',
  },
  {
    id: 'solis-audio',
    index: '03',
    title: 'Solis Acoustics',
    client: 'Solis Sound Lab',
    year: '2025',
    category: 'E-Commerce',
    tagline: 'Tactile storefront for studio-grade spatial headphones.',
    description:
      'A conversion-focused headless commerce experience combining smooth product color switching, interactive acoustic frequency visualizers, and lightning checkout.',
    challenge:
      'High drop-off on product pages because static studio photos failed to convey build quality or sound signature.',
    solution:
      'Paired crisp responsive macro showcases with subtle WebGL soundwave canvases and a sub-second cart drawer built for mobile-first shoppers.',
    metrics: [
      { label: 'Conversion Lift', value: '+64%' },
      { label: 'Cart Speed', value: '180ms' },
      { label: 'Bounce Drop', value: '-41%' },
    ],
    stack: ['React', 'Shopify Headless', 'Framer Motion', 'Tailwind CSS'],
    deliverables: [
      'Headless Storefront',
      'Interactive Audio Visualizer',
      'Checkout Flow Optimization',
      'CMS Integration',
    ],
    accent: '#06B6D4',
    accentAlt: '#67E8F9',
    image: '/images/work-solis.jpg',
    pattern: 'waves',
  },
  {
    id: 'vanta-labs',
    index: '04',
    title: 'Vanta Robotics',
    client: 'Vanta Autonomous Inc.',
    year: '2025',
    category: 'Brand Sites',
    tagline: 'Editorial digital flagship for an autonomous warehouse startup.',
    description:
      'Kinetic typography, scroll-scrubbed manifesto chapters, and interactive fleet simulations turning deep industrial tech into a memorable Series B narrative.',
    challenge:
      'Investors and enterprise buyers couldn’t quickly grasp how Vanta’s software orchestrated thousands of bots in real time.',
    solution:
      'Crafted a bold storytelling site featuring interactive node topology previews, crisp dual-theme presentation, and effortless CMS publishing.',
    metrics: [
      { label: 'Series B Raised', value: '$42M' },
      { label: 'Demo Requests', value: '3.4x' },
      { label: 'Core Web Vitals', value: '100%' },
    ],
    stack: ['Vite', 'React', 'Framer Motion', 'Lenis', 'TypeScript'],
    deliverables: [
      'Brand Digital Flagship',
      'Interactive Node Diagrams',
      'Motion System',
      'Investor Portal',
    ],
    accent: '#0E7490',
    accentAlt: '#22D3EE',
    image: '/images/work-vanta.jpg',
    pattern: 'nodes',
  },
  {
    id: 'prism-cloud',
    index: '05',
    title: 'Prism Compute',
    client: 'Prism Cloud Infrastructure',
    year: '2026',
    category: '3D / WebGL',
    tagline: 'Interactive global edge-network globe & developer docs hub.',
    description:
      'An atmospheric WebGL hero showcasing 140+ live edge nodes across a glass sphere, paired with ultra-fast documentation and interactive latency calculators.',
    challenge:
      'Developer tools often look indistinguishable; Prism needed a signature visual identity without sacrificing documentation speed.',
    solution:
      'Isolated the WebGL canvas on its own render budget with graceful reduced-motion fallbacks and instant page transitions across docs and pricing.',
    metrics: [
      { label: 'Signups / Mo', value: '+148%' },
      { label: 'Docs Search', value: '<20ms' },
      { label: 'Uptime SLA', value: '99.99%' },
    ],
    stack: ['React', 'Three.js', 'GLSL', 'MDX', 'Tailwind CSS'],
    deliverables: [
      '3D Edge Globe',
      'Developer Portal',
      'Latency Calculator',
      'Theme Engine',
    ],
    accent: '#0891B2',
    accentAlt: '#67E8F9',
    image: '/images/work-prism.jpg',
    pattern: 'prism',
    featuredSpan: true,
  },
  {
    id: 'nordic-form',
    index: '06',
    title: 'Forme Studio',
    client: 'Forme Architectural Objects',
    year: '2025',
    category: 'E-Commerce',
    tagline: 'Minimalist digital showroom for bespoke architectural lighting.',
    description:
      'Serene dual-theme catalog allowing architects to explore finishes, download spec sheets, and configure room-scale fixture packs smoothly.',
    challenge:
      'Trade buyers struggled to compare finishes and download CAD/IES specs across hundreds of product SKUs.',
    solution:
      'Built a razor-sharp grid system with dynamic finish previews, instant spec filtering, and quote-request drawers tailored for architectural studios.',
    metrics: [
      { label: 'Trade Inquiries', value: '+89%' },
      { label: 'Spec Downloads', value: '12.4k' },
      { label: 'Page Weight', value: '380kb' },
    ],
    stack: ['Next.js', 'Sanity CMS', 'GSAP', 'TypeScript'],
    deliverables: [
      'Digital Showroom',
      'Trade Quote Engine',
      'CMS Architecture',
      'Responsive UI Kit',
    ],
    accent: '#155E75',
    accentAlt: '#22D3EE',
    image: '/images/work-forme.jpg',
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
      'Small Potato Stuffs turned our dense CAD product into a browser experience investors couldn’t stop orbiting. Demo requests more than doubled in the first month.',
    author: 'Elena Vance',
    role: 'VP of Product',
    company: 'Kestrel Aero Systems',
  },
  {
    quote:
      'Rare agency that obsesses equally over shader polish and Core Web Vitals. Every transition feels intentional, fast, and effortlessly solid on mobile.',
    author: 'Marcus Chen',
    role: 'Co-Founder & CTO',
    company: 'Prism Cloud',
  },
  {
    quote:
      'They rebuilt our entire storefront and brand language in five weeks flat. Clean code, zero drama, and our conversion rate jumped 64% right out of the gate.',
    author: 'Sora Lindqvist',
    role: 'Creative Director',
    company: 'Solis Sound Lab',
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
