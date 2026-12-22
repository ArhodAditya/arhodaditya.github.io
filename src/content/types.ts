/**
 * The shape of src/content/content.json, the one file that holds every word, link and image on the site.
 * The editor panel at /admin edits that file; the site reads it at build time.
 *
 * Fields marked "rich" accept a small Markdown subset: **bold**, *italic*, `code` and [link text](https://…).
 */

export type SocialId = 'github' | 'linkedin' | 'x' | 'facebook' | 'instagram'
export type SkillIcon = 'layout' | 'database' | 'megaphone' | 'cpu'
export type BookArt = 'sunrise' | 'lamp' | 'path' | 'days'

export interface ImageRef {
  src: string
  alt: string
}

export interface SocialLink {
  id: SocialId
  /** Full label, used in the Contact tiles */
  label: string
  /** Short label, used in the hero's link row */
  short: string
  handle: string
  href: string
  /** Shown in the hero's row of links */
  inHero: boolean
}

export interface SiteProfile {
  name: string
  firstName: string
  lastName: string
  location: string
  timeZone: string
  timeZoneLabel: string
  email: string
  /** Path of the CV in /public, e.g. /cv.pdf */
  resume: string
  url: string
  availability: string
  roles: string[]
  socials: SocialLink[]
}

export interface SeoSettings {
  title: string
  description: string
  /** 1200 × 630 share image, path in /public */
  ogImage: string
  ogImageAlt: string
  jobTitle: string
}

export interface BriefFact {
  label: string
  value: string
  /** Optional: an in-page anchor like #work, a file in /public, or a full link */
  href: string
}

export interface HeroContent {
  status: { label: string; detail: string }
  cta: { label: string; href: string }
  roles: string[]
  headline: string[]
  description: string
  portrait: ImageRef & { width: number; height: number }
  /** The short-version card under the name */
  brief: {
    eyebrow: string
    /** {projects} becomes the number of projects */
    badge: { value: string; label: string }
    facts: BriefFact[]
    /** {clock} becomes the live local time */
    footer: string
    link: { label: string; href: string }
    /** Caption beside the envelope when the card is sealed */
    sealing: string
    /** Word in the postmark above today's date */
    postmark: string
  }
}

export interface Service {
  title: string
  /** rich */
  body: string
  points: string[]
  proof: { label: string; href: string }[]
}

export interface ProjectFeature {
  title: string
  /** rich */
  body: string
}

export interface ProjectBook {
  coverLines: string[]
  /** Short label on the book's first page, e.g. E-commerce */
  chapter: string
  art: BookArt
  cover: string
  type: string
  spine: string
  chapterTitle: string
}

export interface Project {
  id: string
  /** Featured projects get the full spread; the rest sit in "More work" */
  featured: boolean
  /** Shown as a book in the hero card */
  inHero: boolean
  kicker: string
  name: string
  status: string
  context: string
  /** rich */
  overview: string
  /** One line for the hero book and the compact card */
  summary: string
  facts: { term: string; detail: string }[]
  stack: string[]
  domain: string
  url: string
  sourceUrl: string
  screens: { desktop: ImageRef; mobile: ImageRef }
  brandMark: ImageRef | null
  featuresTitle: string
  features: ProjectFeature[]
  book: ProjectBook
}

export interface ExperienceItem {
  org: string
  orgNote: string
  url: string
  role: string
  period: string
  type: string
  /** rich, one line each */
  points: string[]
  tags: string[]
}

export interface SkillGroup {
  icon: SkillIcon
  title: string
  items: string[]
}

export interface Article {
  kicker: string
  source: string
  title: string
  url: string
  published: string
  description: string
  boardLabel: string
}

export interface SiteContent {
  seo: SeoSettings
  profile: SiteProfile
  hero: HeroContent
  ticker: string[]
  services: { title: string; accent: string; readout: string; intro: string; items: Service[] }
  work: { title: string; accent: string; moreTitle: string; projects: Project[] }
  experience: { title: string; accent: string; readout: string; items: ExperienceItem[] }
  about: {
    title: string
    accent: string
    readout: string
    /** rich */
    bio: string
    glance: { term: string; detail: string }[]
    skillsTitle: string
    skills: SkillGroup[]
  }
  education: {
    title: string
    status: string
    degree: string
    school: string
    note: string
    path: { from: string; to: string }
    focus: string[]
    certifications: { name: string; meta: string }[]
  }
  writing: { title: string; accent: string; articles: Article[] }
  contact: {
    titleLead: string
    titleAccent: string
    /** rich */
    sub: string
    cta: string
    emailSubject: string
    note: string
  }
}
