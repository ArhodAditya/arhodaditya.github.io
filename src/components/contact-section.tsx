import type { CSSProperties } from 'react'
import { ArrowUpRightIcon } from 'lucide-react'
import { BrandIcon } from '@/components/brand-icon'
import { LiveClock } from '@/components/live-clock'
import { Reveal } from '@/components/reveal'
import { Accent, SectionHeader } from '@/components/section-header'
import { InkLink } from '@/components/ui/ink-link'
import { useContent } from '@/content/context'
import { asset } from '@/lib/asset'
import { Rich } from '@/lib/rich'
import { cn } from '@/lib/utils'

/**
 * Contact, on a page of ink: the hero's splash colour returns to close the page, the way it opened.
 */
export function ContactSection({ index }: { index: string }) {
  const { contact, profile } = useContent()
  const SITE = profile
  const SOCIAL_LINKS = profile.socials
  const mailto = `mailto:${profile.email}${contact.emailSubject ? `?subject=${encodeURIComponent(contact.emailSubject)}` : ''}`

  return (
    <section id='contact' aria-labelledby='contact-title' className='bg-ink text-paper'>
      <div className='page-wrap pt-24 pb-16 md:pt-32 md:pb-20'>
        <SectionHeader
          index={index}
          id='contact-title'
          tone='paper'
          readout='Contact & Socials'
          className='mb-10 md:mb-12'
          title={
            <>
              {contact.titleLead} <Accent>{contact.titleAccent}</Accent>
            </>
          }
        />

        <p className='max-w-3xl text-xl/relaxed text-paper/70 md:text-2xl/relaxed [&_strong]:font-semibold [&_strong]:text-paper'>
          <Rich text={contact.sub} />
        </p>

        <div className='mt-10 flex flex-wrap items-center gap-x-8 gap-y-5'>
          <InkLink href={mailto} tone='paper' size='lg' arrow='up-right'>
            {contact.cta}
          </InkLink>
          <a
            href={mailto}
            className='text-lg break-all text-paper underline decoration-vermilion decoration-2 underline-offset-[6px] transition-colors hover:text-vermilion md:text-xl'
          >
            {SITE.email}
          </a>
        </div>

        <p className='mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-paper/60'>
          {contact.note && <span>{contact.note}</span>}
          {profile.resume && (
            <a
              href={asset(profile.resume)}
              download
              className='font-semibold text-paper underline decoration-vermilion decoration-2 underline-offset-4 transition-colors hover:text-vermilion'
            >
              Download CV (PDF)
            </a>
          )}
        </p>

        {/* Revealed as one sheet: the hairlines are the grid's own background showing through 1px gaps */}
        <Reveal className='mt-16 lg:mt-20'>
          <ul
            aria-label='Social links'
            style={{ '--cols': SOCIAL_LINKS.length } as CSSProperties}
            className='grid grid-cols-2 gap-px border border-paper/15 bg-paper/15 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]'
          >
            {SOCIAL_LINKS.map(link => (
              <li key={`${link.id}-${link.href}`} className={cn('bg-ink lg:col-span-1', SOCIAL_LINKS.length % 2 === 1 && 'last:col-span-2 lg:last:col-span-1')}>
                <a
                  href={link.href}
                  target='_blank'
                  rel='noreferrer'
                  className='group/tile relative isolate flex h-full min-h-[136px] flex-col justify-between gap-8 overflow-hidden p-5 text-paper transition-colors duration-500 ease-ink hover:text-ink focus-visible:text-ink focus-visible:outline-offset-[-4px] md:min-h-[168px] md:p-6'
                >
                  <span
                    aria-hidden
                    className='absolute inset-0 -z-10 origin-bottom scale-y-0 bg-paper transition-transform duration-500 ease-ink group-hover/tile:scale-y-100 group-focus-visible/tile:scale-y-100 motion-reduce:transition-none'
                  />
                  <span className='flex items-start justify-between'>
                    <BrandIcon id={link.id} className='size-6' />
                    <ArrowUpRightIcon
                      aria-hidden
                      strokeWidth={1.8}
                      className='size-5 text-vermilion transition-transform duration-500 ease-ink group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5'
                    />
                  </span>
                  <span>
                    <span className='block text-lg font-semibold'>{link.label}</span>
                    <span className='mt-1 block font-mono text-[12px] break-all text-paper/60 transition-colors duration-500 group-hover/tile:text-ink/60 group-focus-visible/tile:text-ink/60'>
                      {link.handle}
                    </span>
                  </span>
                  <span className='sr-only'> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <p className='mt-12 flex flex-wrap gap-x-10 gap-y-3 font-mono text-[11px] tracking-[0.2em] text-paper/60 uppercase'>
          <span>
            Base · <span className='text-paper'>{SITE.location}</span>
          </span>
          <span>
            Local time ·{' '}
            <span className='text-paper'>
              <LiveClock /> {SITE.timeZoneLabel}
            </span>
          </span>
        </p>
      </div>
    </section>
  )
}
