import type { EliasProps } from '@/components/ui/elias-author-hero'
import type { SiteContent } from '@/content'
import { asset } from '@/lib/asset'

/**
 * Maps content.json onto the Elias hero's props: the books are the projects marked "Show in hero", and the
 * letter types out the notes one after another, each with its theme.
 */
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
    letter: {
      eyebrow: hero.letter.eyebrow,
      greeting: hero.letter.greeting,
      stamp: hero.letter.stamp,
      postmark: 'Tomorrow',
      seal: profile.firstName.charAt(0).toUpperCase(),
      sealing: hero.letter.sealing,
      messages: hero.letter.notes.map(note => note.text),
      themes: hero.letter.notes.map(note => note.theme),
      counter: 'Note',
    },
    socialLinks: profile.socials.filter(link => link.inHero).map(link => ({ label: link.short, href: link.href })),
  }
}
