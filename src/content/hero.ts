import type { EliasProps } from '@/components/ui/elias-author-hero'
import type { SiteContent } from '@/content'
import { asset } from '@/lib/asset'

/**
 * Maps content.json onto the Elias hero's props: the books are the projects marked "Show in hero", and the
 * short-version card shows the facts, with {projects} as the number of projects and {clock} as the live time.
 */
// A file in /public resolves against the site's base path; anchors and full links pass through
const localHref = (href: string) => (href.startsWith('/') ? asset(href) : href.trim())

export function buildHeroProps(content: SiteContent): EliasProps {
  const { profile, hero, work } = content
  const books = work.projects.filter(project => project.inHero)

  return {
    brand: { name: profile.firstName, href: '#top' },
    navLinks: {
      left: [
        { label: 'Work', href: '#work' },
        { label: 'Experience', href: '#experience' },
      ],
      right: [
        { label: 'About', href: '#about' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    navCta: hero.cta,
    navStatus: hero.status,
    // A no-break space keeps "Sen Gupta" one word when the hero splits the name into letters
    name: { first: profile.firstName, last: profile.lastName.replace(/ /g, '\u00a0') },
    intro: { roles: hero.roles, headline: hero.headline, description: hero.description },
    portrait: { ...hero.portrait, src: asset(hero.portrait.src) },
    books: books.map((project, index) => ({
      label: project.name,
      title: project.name,
      coverLines: project.book.coverLines,
      topics: project.stack.slice(0, 2),
      art: project.book.art,
      colors: { cover: project.book.cover, type: project.book.type, spine: project.book.spine },
      chapter: `${String(index + 1).padStart(2, '0')} · ${project.book.chapter || project.kicker}`,
      chapterTitle: project.book.chapterTitle,
      text: project.summary,
    })),
    bookCard: { href: '#work', open: 'Open', close: 'Close and show the next project', folio: '1' },
    brief: {
      eyebrow: hero.brief.eyebrow,
      badge: { value: hero.brief.badge.value.replace('{projects}', String(work.projects.length)), label: hero.brief.badge.label },
      facts: hero.brief.facts
        .filter(fact => fact.label.trim() || fact.value.trim())
        .map(fact => ({ label: fact.label, value: fact.value, href: localHref(fact.href) })),
      footer: hero.brief.footer,
      link: { label: hero.brief.link.label, href: localHref(hero.brief.link.href) },
      timeZone: profile.timeZone,
      sealing: hero.brief.sealing ?? '',
      postmark: hero.brief.postmark ?? '',
      seal: profile.firstName.charAt(0).toUpperCase(),
    },
    socialLinks: profile.socials.filter(link => link.inHero).map(link => ({ label: link.short, href: link.href })),
  }
}
