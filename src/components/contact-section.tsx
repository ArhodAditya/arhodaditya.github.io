import { ArrowUpRightIcon } from 'lucide-react'
import { BrandIcon } from '@/components/brand-icon'
import { LiveClock } from '@/components/live-clock'
import { Reveal } from '@/components/reveal'
import { Accent, SectionHeader } from '@/components/section-header'
import { InkLink } from '@/components/ui/ink-link'
import { CONTACT } from '@/content/portfolio'
import { SITE, SOCIAL_LINKS } from '@/content/site'

/**
 * 04 / Contact & Socials, on a page of ink: the hero's splash colour returns to close the page, the way it opened.
 */
export function ContactSection() {
  return (
    <section id='contact' aria-labelledby='contact-title' className='bg-ink text-paper'>
      <div className='page-wrap pt-24 pb-16 md:pt-32 md:pb-20'>
        <SectionHeader
          index='04'
          id='contact-title'
          tone='paper'
          readout='Contact & Socials'
          className='mb-10 md:mb-12'
          title={
            <>
              {CONTACT.title.lead} <Accent>{CONTACT.title.accent}</Accent>
            </>
          }
        />

        <p className='max-w-2xl text-xl/relaxed text-paper/70 md:text-2xl/relaxed'>{CONTACT.sub}</p>

        <div className='mt-10 flex flex-wrap items-center gap-x-8 gap-y-5'>
          <InkLink href={`mailto:${SITE.email}`} tone='paper' size='lg' arrow='up-right'>
            Send email
          </InkLink>
          <a
            href={`mailto:${SITE.email}`}
            className='text-lg break-all text-paper underline decoration-vermilion decoration-2 underline-offset-[6px] transition-colors hover:text-vermilion md:text-xl'
          >
            {SITE.email}
          </a>
        </div>

        {/* Revealed as one sheet: the hairlines are the grid's own background showing through 1px gaps */}
        <Reveal className='mt-16 lg:mt-20'>
          <ul
            aria-label='Social links'
            className='grid grid-cols-2 gap-px border border-paper/15 bg-paper/15 lg:grid-cols-5'
          >
            {SOCIAL_LINKS.map(link => (
              <li key={link.id} className='bg-ink last:col-span-2 lg:last:col-span-1'>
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
