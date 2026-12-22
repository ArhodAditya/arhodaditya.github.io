import { ArrowUpRightIcon } from 'lucide-react'
import { RevealItem } from '@/components/reveal'
import { Accent, SectionHeader } from '@/components/section-header'
import { useContent } from '@/content/context'
import { Rich } from '@/lib/rich'

/** Experience: roles and ventures as a ledger, newest first, each row its dates, the company and what was done. */
export function ExperienceSection({ index }: { index: string }) {
  const { experience } = useContent()
  if (experience.items.length === 0) return null

  return (
    <section id='experience' aria-labelledby='experience-title' className='border-t border-rule'>
      <div className='page-wrap py-24 md:py-32'>
        <SectionHeader
          index={index}
          id='experience-title'
          title={
            <>
              {experience.title} {experience.accent && <Accent>{experience.accent}</Accent>}
            </>
          }
          readout={experience.readout}
        />

        <ol className='border-t border-ink'>
          {experience.items.map((item, i) => (
            <RevealItem
              key={`${item.org}-${i}`}
              delay={i * 0.05}
              className='grid gap-x-10 gap-y-5 border-b border-rule py-9 md:grid-cols-12 md:py-11'
            >
              <div className='md:col-span-3'>
                {item.period && (
                  <p className='font-mono text-[12px] tracking-[0.16em] text-ink uppercase'>{item.period}</p>
                )}
                {item.type && (
                  <p className='mt-2 font-mono text-[11px] tracking-[0.18em] text-ash uppercase'>{item.type}</p>
                )}
              </div>

              <div className='md:col-span-4'>
                <h3 className='font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[0.92] font-black tracking-[-0.02em] uppercase'>
                  {item.url ? (
                    <a
                      href={item.url}
                      target='_blank'
                      rel='noreferrer'
                      className='group/org inline-flex items-start gap-2 decoration-vermilion decoration-[3px] underline-offset-[6px] hover:underline'
                    >
                      {item.org}
                      <ArrowUpRightIcon
                        aria-hidden
                        className='mt-1 size-5 shrink-0 text-vermilion transition-transform group-hover/org:translate-x-0.5 group-hover/org:-translate-y-0.5'
                        strokeWidth={2.2}
                      />
                      <span className='sr-only'> (opens in a new tab)</span>
                    </a>
                  ) : (
                    item.org
                  )}
                </h3>
                <p className='mt-3 text-lg font-semibold text-ink'>{item.role}</p>
                {item.orgNote && <p className='mt-1 text-[15px] text-ash'>{item.orgNote}</p>}
              </div>

              <div className='md:col-span-5'>
                {item.points.length > 0 && (
                  <ul className='space-y-3'>
                    {item.points.map((point, p) => (
                      <li key={p} className='rich-text flex gap-3 text-[16px]/relaxed text-ink'>
                        <span aria-hidden className='mt-[11px] h-px w-4 shrink-0 bg-vermilion' />
                        <span>
                          <Rich text={point} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {item.tags.length > 0 && (
                  <ul aria-label='Skills used' className='mt-5 flex flex-wrap gap-2'>
                    {item.tags.map(tag => (
                      <li key={tag} className='rounded-full border border-ink/20 px-3 py-1 text-[12.5px] font-medium text-ink'>
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </RevealItem>
          ))}
        </ol>
      </div>
    </section>
  )
}
