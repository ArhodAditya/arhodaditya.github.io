import type { ReactNode } from 'react'
import { Nowrap } from '@/components/nowrap'

/**
 * The portfolio's long-form content, carried over word for word from the original single-file site.
 * Rich text keeps its emphasis as JSX, so <strong>, <em> and <code> read exactly as before.
 */

/* ------------------------------ 01 / Selected Work ------------------------------ */

export interface ProjectFeature {
  title: string
  body: ReactNode
}

export interface Project {
  id: 'maeir' | 'tws' | 'helia'
  index: string
  kicker: string
  name: string
  status: string
  /** Shown beside the status, e.g. how the project came about */
  context?: string
  overview: ReactNode
  facts: { term: string; detail: ReactNode }[]
  stack: string[]
  domain: string
  url: string
  screens: {
    desktop: { src: string; alt: string }
    mobile: { src: string; alt: string }
  }
  /** A brand image laid on the screens like a print, where the project has one */
  brandMark?: { src: string; alt: string; width: number; height: number }
  featuresTitle: string
  features: ProjectFeature[]
}

export const WORK = {
  readout: '3 projects · all live',
  activeBuilds:
    'Currently working on new full-stack web applications and AI-integrated tools—more case studies coming soon.',
}

export const PROJECTS: Project[] = [
  {
    id: 'maeir',
    index: '01',
    kicker: 'E-Commerce Platform',
    name: 'Maéir Trinkets',
    status: 'Live · Production',
    overview: (
      <>
        A custom luxury boutique <Nowrap>e-commerce</Nowrap> storefront built for an imported glass-bangles and jewelry
        brand in Chattogram, delivering nationwide across Bangladesh.
      </>
    ),
    facts: [
      { term: 'Role', detail: 'Co-Founder & Full-Stack Web Developer' },
      { term: 'Catalogue', detail: '150+ pieces, delivered to every district' },
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Cloudinary', 'Vercel'],
    domain: 'maeirtrinkets.com',
    url: 'https://maeirtrinkets.com/',
    screens: {
      desktop: { src: '/maeir-desktop.jpg', alt: 'Maéir Trinkets home page on desktop' },
      mobile: { src: '/maeir-mobile.jpg', alt: 'Maéir Trinkets home page on a phone' },
    },
    brandMark: { src: '/mt.png', alt: 'The Maéir Trinkets monogram', width: 625, height: 616 },
    featuresTitle: 'Key features built',
    features: [
      {
        title: 'Curated Storefront & Discovery',
        body: (
          <>
            Product <em>Rooms</em> (Bangles, Earrings, Necklaces, Sets, Gifting), a <em>Signature Lines</em> showcase,{' '}
            <em>The Edit</em> new-arrivals carousel and <em>Shop by Occasion</em> collections (Bridal, Holud, Eid, Puja,
            Pohela Boishakh), across a <strong>150+ piece catalogue</strong> with room filters, an in-stock toggle and
            price sorting.
          </>
        ),
      },
      {
        title: 'Conversion & Checkout UX',
        body: (
          <>
            Persistent shopping bag with an <strong>itemised bill breakdown</strong>, wishlist, instant search across
            pieces and colours, colourway and bangle-size variants with a size guide,{' '}
            <strong>back-in-stock requests</strong> for sold-out sizes, zone-based delivery pricing and direct{' '}
            <strong>WhatsApp Concierge</strong> checkout.
          </>
        ),
      },
      {
        title: 'Member Accounts & AI Shopping Assistant',
        body: (
          <>
            <strong>Member accounts</strong> with password or 6-digit email-code sign-in, saved details for faster
            checkout, and every order’s receipt and progress in one place. An <strong>AI shopping assistant</strong>{' '}
            answers in English, <span lang='bn'>বাংলা</span> and Banglish, and a verified-client <em>Guest Book</em>{' '}
            shows real reviews.
          </>
        ),
      },
      {
        title: 'Admin & Backend',
        body: (
          <>
            Powered by <strong>Next.js (App Router)</strong>, <strong>React</strong>, <strong>Tailwind CSS</strong>,{' '}
            <strong>Supabase (PostgreSQL + Row-Level Security)</strong>, and <strong>Cloudinary</strong> image
            optimization—featuring a role-guarded admin dashboard for product/occasion management, suggested pairings,
            and order handling.
          </>
        ),
      },
    ],
  },
  {
    id: 'tws',
    index: '02',
    kicker: 'Media, Community & Merch Platform',
    name: 'The Whites Stories',
    status: 'Live · Production',
    overview: (
      <>
        An independent digital home for Bangladeshi Real Madrid supporters (
        <i lang='es'>Pasión Blanca, Desde Bangladesh</i>), uniting editorial journalism, interactive fan tools, and
        official community merchandise drops.
      </>
    ),
    facts: [
      { term: 'Role', detail: 'Founder & Lead Developer' },
      { term: 'Platform', detail: 'Newsroom, Fans Zone and store in one app' },
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'Cloudinary', 'Vercel'],
    domain: 'twsbd.page',
    url: 'https://twsbd.page/',
    screens: {
      desktop: { src: '/tws-desktop.jpg', alt: 'The Whites Stories home page on desktop' },
      mobile: { src: '/tws-mobile.jpg', alt: 'The Whites Stories home page on a phone' },
    },
    featuresTitle: 'Key features built',
    features: [
      {
        title: 'Multi-Author Editorial Newsroom',
        body: (
          <>
            Publishing platform for match reports, transfer coverage, and tactical breakdowns with author profiles,
            category tags, and SEO structure, with several writers publishing{' '}
            <strong>
              bylined analysis through the <Nowrap>2026–27</Nowrap> season
            </strong>
            .
          </>
        ),
      },
      {
        title: 'Interactive Fans Zone',
        body: (
          <>
            <em>The Madridista Command Center</em>: a <strong>globe and timeline</strong> tracing all 15 European Cups
            across 11 cities, from Paris 1956 to London 2024; a <strong>Squad Builder</strong> to pick a formation,
            build a dream XI from the real squad and export it to share; and a moderated <em>Fan Voices</em> wall.
          </>
        ),
      },
      {
        title: 'Integrated Merch Store',
        body: (
          <>
            Pre-order and drop storefront for{' '}
            <strong>
              <Nowrap>2026–27</Nowrap> Real Madrid jerseys
            </strong>
            , streetwear hoodies and turf trainers, with variant selection, a persistent cart drawer, and nationwide
            shipping from Chattogram.
          </>
        ),
      },
      {
        title: 'Members & Mobile Experience',
        body: (
          <>
            <strong>Member login</strong> for profiles and fan reviews, a light/dark theme switch, and an{' '}
            <strong>app-style bottom navigation bar</strong> on phones for Home, Shop, News and Cart.
          </>
        ),
      },
    ],
  },
  {
    id: 'helia',
    index: '03',
    kicker: 'Full-Stack E-Commerce Web Application',
    name: 'Helia',
    status: 'Live',
    context: 'CSE Coursework · Solo Full-Stack Build',
    overview: (
      <>
        A full-stack, Bangladesh-localized <Nowrap>e-commerce</Nowrap> platform built from scratch without heavy
        frameworks for my B.Sc. in CSE coursework. Engineered solo from database schema to deployment, Helia pairs a
        responsive customer storefront with an admin operations and analytics dashboard.
      </>
    ),
    facts: [
      { term: 'Role', detail: 'Solo Full-Stack Developer' },
      {
        term: 'Source',
        detail: (
          <a
            className='underline decoration-vermilion decoration-2 underline-offset-4 transition-colors hover:text-vermilion'
            href='https://github.com/ArhodAditya/helia-ecommerce'
            target='_blank'
            rel='noreferrer'
          >
            ArhodAditya/<wbr />
            <Nowrap>helia-ecommerce</Nowrap>
            <span className='sr-only'> on GitHub (opens in a new tab)</span>
          </a>
        ),
      },
    ],
    stack: ['PHP 8', 'MySQL', 'PDO', 'JavaScript', 'Bootstrap 5', 'HTML5', 'CSS3', 'Chart.js', 'SVG'],
    domain: 'heliashop.site.je',
    url: 'https://heliashop.site.je/',
    screens: {
      desktop: { src: '/helia-desktop.jpg', alt: 'Helia storefront home page on desktop' },
      mobile: { src: '/helia-mobile.jpg', alt: 'Helia storefront home page on a phone' },
    },
    featuresTitle: 'Key features & engineering highlights',
    features: [
      {
        title: 'Normalized 8-Table MySQL Schema',
        body: (
          <>
            Designed relational tables (<code>admins</code>, <code>users</code>, <code>categories</code>,{' '}
            <code>products</code>, <code>coupons</code>, <code>orders</code>, <code>order_items</code>,{' '}
            <code>reviews</code>) with foreign key constraints and an <code>order_items</code> bridge table for accurate
            multi-item order history and stock tracking.
          </>
        ),
      },
      {
        title: 'Localized Storefront & Checkout',
        body: (
          <>
            Session-based cart, wishlist, dynamic category/keyword filtering, promo-code validation (expiry and minimum
            spend checks), verified buyer reviews, and local payment flows (<strong>Cash on Delivery</strong>,{' '}
            <strong>bKash</strong>, <strong>Nagad</strong>) with Bangla-friendly typography.
          </>
        ),
      },
      {
        title: 'Admin Dashboard & Analytics',
        body: (
          <>
            Full CRUD for products, image uploads, categories, and coupons; live order status tracking (
            <code>Pending</code> → <code>Confirmed</code> → <code>Shipped</code> → <code>Delivered</code>); interactive{' '}
            <strong>Chart.js</strong> revenue/category charts; and one-click CSV/PDF sales report exports.
          </>
        ),
      },
      {
        title: 'Security & Custom UI',
        body: (
          <>
            Protected against SQL Injection (<code>PDO</code> prepared statements with{' '}
            <code>EMULATE_PREPARES =&gt; false</code>), XSS (<code>htmlspecialchars</code> escaping), and credential
            leaks (<code>.gitignore</code>-excluded <code>env.php</code>), paired with custom inline SVG branding and a
            Light/Dark theme toggle.
          </>
        ),
      },
    ],
  },
]

/** The core stack, as the old hero's marquee listed it */
export const CORE_STACK = [
  'Next.js',
  'React',
  'Tailwind CSS',
  'Supabase',
  'PostgreSQL',
  'MySQL',
  'Row-Level Security',
  'Cloudinary',
  'Vercel',
  'JavaScript ES6+',
  'Chart.js',
  'PHP',
  'REST APIs',
  'Git & GitHub',
  'Claude Code',
]

/* ------------------------------ 02 / About ------------------------------ */

export const ABOUT = {
  readout: 'B.Sc. CSE · Chattogram',
  bio: (
    <>
      I design, build, and operate production web <Nowrap>platforms—from</Nowrap> custom <Nowrap>e-commerce</Nowrap>{' '}
      storefronts to
      high-traffic sports media and community hubs. Based in Chattogram, Bangladesh, I work primarily with{' '}
      <strong>Next.js</strong>, <strong>React</strong>, <strong>Tailwind CSS</strong>, and <strong>Supabase</strong> to
      turn real business and community needs into fast, reliable web products.
    </>
  ),
  /** The readouts that framed the old hero portrait */
  dossier: { id: 'ASG-01', status: 'Online', liveProjects: '3 projects live', pairing: 'Next.js × Supabase' },
}

export const STACK = {
  readout: '3 areas · 24 skills',
  groups: [
    {
      icon: 'layout',
      title: 'Frontend & UI',
      items: [
        'Next.js (App Router)',
        'React',
        'JavaScript (ES6+)',
        'Chart.js',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'Responsive Design',
      ],
    },
    {
      icon: 'database',
      title: 'Backend, Data & Cloud',
      items: [
        'Supabase',
        'PostgreSQL',
        'MySQL',
        'Row-Level Security (RLS)',
        'REST APIs',
        'PHP',
        'Cloudinary',
        'Vercel',
        'Git & GitHub',
      ],
    },
    {
      icon: 'cpu',
      title: 'Core CS & Workflow',
      items: [
        'C++',
        'Java (OOP)',
        'SQL & Database Design',
        'Data Structures & Algorithms',
        'Computer Networking',
        'Digital Logic Design',
        'AI-Assisted Development (Claude Code)',
      ],
    },
  ],
} as const

export const EDUCATION = {
  readout: 'B.Sc. CSE · in progress',
  path: { from: 'AIUB', to: 'EDU', label: 'Credit transfer from AIUB to East Delta University' },
  status: 'Ongoing',
  degree: 'B.Sc. in Computer Science & Engineering',
  school: 'East Delta University (EDU), Chattogram, Bangladesh',
  note: 'Transferred foundational credits from American International University-Bangladesh (AIUB).',
  focus: [
    'Algorithms',
    'Database Management Systems',
    'Digital Logic Design',
    'Computer Networking',
    'Engineering Mathematics',
  ],
  certifications: [
    { icon: 'award', name: 'Cisco IT Essentials', meta: 'Certificate' },
    { icon: 'language', name: 'British Council English', meta: 'B1 Intermediate' },
  ],
} as const

/* ------------------------------ 03 / Featured Writing ------------------------------ */

export const WRITING = {
  readout: 'Published · Jun 21, 2026',
  published: '2026-06-21',
  kicker: 'Tactical History · The Whites Stories',
  source: '(twsbd.page)',
  title: 'The Necessary Antidote: Madrid’s Mourinho Era',
  url: 'https://www.twsbd.page/news/the-necessary-antidote-madrids-mourinho-era',
  description:
    'A structural breakdown of the tactical and cultural shift José Mourinho brought to Real Madrid, analyzing how his tenure acted as a counter-force in modern football.',
  cta: 'Read article',
  boardLabel: 'Counter-attack · 2010–13',
}

/* ------------------------------ 04 / Contact ------------------------------ */

export const CONTACT = {
  title: { lead: 'Let’s build something', accent: 'together.' },
  sub: (
    <>
      Open to freelance web development, custom <Nowrap>e-commerce</Nowrap> builds, and junior software engineering
      roles.
    </>
  ),
}
