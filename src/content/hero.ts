import type { EliasProps } from '@/components/ui/elias-author-hero'
import { SITE, SOCIAL_LINKS } from '@/content/site'

/**
 * Everything the Elias hero shows, written from the original portfolio.
 *
 * - The three "books" are the three flagship case studies; each opens to its real overview.
 * - The portrait is a transparent cut-out of /adityapfp.png (the original file is untouched and still used for
 *   link previews): the hero stands a cut-out figure in front of the giant name, which an opaque photo would hide.
 */
export const HERO_DATA = {
  brand: { name: 'Aditya', href: '#top' },
  navLinks: {
    left: [
      { label: 'Work', href: '#work' },
      { label: 'About', href: '#about' },
    ],
    right: [
      { label: 'Writing', href: '#writing' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  navCta: { label: 'Resume', href: SITE.resume },
  navStatus: { label: 'Available', detail: 'Remote & freelance' },

  // A no-break space keeps "Sen Gupta" one word when the hero splits it into letters
  name: { first: 'Aditya', last: 'Sen Gupta' },

  intro: {
    // The full titles wrap to four lines beside the name, so the first is abbreviated here; About lists them in full
    roles: ['CS Undergraduate', 'Full-Stack Web Developer', 'Digital Product Builder'],
    headline: ['I design, build and', 'operate production', 'web platforms.'],
    description: 'Custom e-commerce storefronts, sports media and community hubs, built in Chattogram.',
  },

  portrait: { src: '/adityapfp-cutout.webp', alt: 'Aditya Sen Gupta', width: 821, height: 1023 },

  books: [
    {
      label: 'Maéir Trinkets',
      title: 'Maéir Trinkets',
      coverLines: ['Maéir', 'Trin-', 'kets'],
      topics: ['Next.js', 'Supabase'],
      art: 'path',
      colors: { cover: '#e2daf0', type: '#171412', spine: '#cfa3b4' },
      chapter: '01 · E-commerce',
      chapterTitle: '150+ pieces, every district',
      text: 'A custom luxury boutique e-commerce storefront for an imported glass-bangles and jewelry brand in Chattogram, delivering nationwide across Bangladesh.',
    },
    {
      label: 'The Whites Stories',
      title: 'The Whites Stories',
      coverLines: ['The', 'Whites', 'Stories'],
      topics: ['Next.js', 'Supabase'],
      art: 'days',
      colors: { cover: '#d3e6f1', type: '#171412', spine: '#e9c46a' },
      chapter: '02 · Media & community',
      chapterTitle: 'Pasión Blanca, desde Bangladesh',
      text: 'An independent digital home for Bangladeshi Real Madrid supporters, uniting editorial journalism, interactive fan tools and official merchandise drops.',
    },
    {
      label: 'Helia',
      title: 'Helia',
      coverLines: ['Helia'],
      topics: ['PHP 8', 'MySQL', 'Chart.js'],
      art: 'sunrise',
      colors: { cover: '#f8dccb', type: '#171412', spine: '#ff9f80' },
      chapter: '03 · Full-stack build',
      chapterTitle: 'Schema to deployment',
      text: 'A Bangladesh-localized e-commerce platform built from scratch for my B.Sc. in CSE coursework, engineered solo from database schema to deployment.',
    },
  ],
  bookCard: { href: '#work', open: 'Open', close: 'Close and show the next project', folio: '1' },

  letter: {
    eyebrow: 'A note to tomorrow',
    greeting: 'Dear tomorrow,',
    stamp: 'Seal & ship',
    postmark: 'Tomorrow',
    seal: 'A',
    sealing: 'Sealed for tomorrow',
    messages: [
      'I will turn one real business need into a fast, reliable web product.',
      'I will ship the next AI-integrated tool and write up the case study.',
      'I will keep every storefront quick, from Chattogram to every district.',
      'I will say yes to one more freelance build, store or junior role.',
    ],
    counter: 'Note',
  },

  // Four fit beside the portrait; the Contact section lists every link, Facebook and email included
  socialLinks: SOCIAL_LINKS.filter(link => link.id !== 'facebook').map(link => ({ label: link.short, href: link.href })),
} satisfies EliasProps
