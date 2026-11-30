/**
 * Site-wide facts and links. Edit these once: the hero, the About block and the Contact section all read them,
 * just like SOCIAL_LINKS and EMAIL did in the old single-file site.
 */

export const SITE = {
  name: 'Aditya Sen Gupta',
  location: 'Chattogram, Bangladesh',
  coordinates: '22.36°N 91.78°E',
  timeZone: 'Asia/Dhaka',
  timeZoneLabel: 'GMT+6',
  email: 'adityasengupta000@gmail.com',
  /** The CV in /public; spaces are URL-encoded but it is the same "ADITYA SEN GUPTA-Resume.pdf" file */
  resume: '/ADITYA%20SEN%20GUPTA-Resume.pdf',
  url: 'https://arhodaditya.github.io/',
  availability: 'Available for remote web projects, freelance builds & junior developer roles',
  roles: ['Computer Science Undergraduate', 'Full-Stack Web Developer', 'Digital Product Builder'],
} as const

export type SocialId = 'github' | 'linkedin' | 'x' | 'facebook' | 'instagram'

export interface SocialLink {
  id: SocialId
  /** Full label, used in the Contact tiles */
  label: string
  /** Short label, used in the hero's link row */
  short: string
  handle: string
  href: string
}

export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'github', label: 'GitHub', short: 'GitHub', handle: '@ArhodAditya', href: 'https://github.com/ArhodAditya' },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    short: 'LinkedIn',
    handle: '@aditya-sen-gupta',
    href: 'https://www.linkedin.com/in/aditya-sen-gupta/',
  },
  { id: 'x', label: 'X (Twitter)', short: 'X', handle: '@AdityaArhod', href: 'https://x.com/AdityaArhod' },
  {
    id: 'facebook',
    label: 'Facebook',
    short: 'Facebook',
    handle: 'Aditya Sen Gupta',
    href: 'https://www.facebook.com/profile.php?id=61589653262794',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    short: 'Instagram',
    handle: '@aditya._.sg',
    href: 'https://www.instagram.com/aditya._.sg',
  },
]
