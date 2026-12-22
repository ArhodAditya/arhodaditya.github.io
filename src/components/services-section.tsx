import { ArrowDownRightIcon } from 'lucide-react'
import { Reveal, RevealItem } from '@/components/reveal'
import { Accent, SectionHeader } from '@/components/section-header'
import { useContent } from '@/content/context'
import { Rich } from '@/lib/rich'
import { cn } from '@/lib/utils'

const pad = (value: number) => String(value).padStart(2, '0')

/** What I do: the three ways a client can hire Aditya, each pointing at the work that proves it. */
export function ServicesSection({ index }: { index: string }) {
  const { services } = useContent()
  if (services.items.length === 0) return null

  return (
    <section id='services' aria-labelledby='services-title'>
      <div className='page-wrap py-24 md:py-32'>
        <SectionHeader
          index={index}
          id='services-title'
          title={
            <>
              {services.title} <Accent>{services.accent}</Accent>
            </>
          }
          readout={services.readout}
        />

        {services.intro && (
          <Reveal>
            <p className='max-w-3xl text-[clamp(1.375rem,2.3vw,2rem)] leading-[1.35] font-light text-pretty text-ink'>
              {services.intro}
            </p>
          </Reveal>
        )}

        <ol
          className={cn(
            'mt-14 grid border-t border-ink md:mt-20',
            services.items.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2',
          )}
        >
          {services.items.map((service, i) => (
            <RevealItem
              key={`${service.title}-${i}`}
              delay={i * 0.08}
              className={cn(
                'flex flex-col border-b border-rule py-9 lg:border-b-0 lg:px-8 lg:py-10 xl:px-10',
                i > 0 && 'lg:border-l',
                i === 0 && 'lg:pl-0 xl:pl-0',
                i === services.items.length - 1 && 'lg:pr-0 xl:pr-0',
              )}
            >
                <span aria-hidden className='font-mono text-[11px] tracking-[0.2em] text-vermilion'>
                  S.{pad(i + 1)}
                </span>
                <h3 className='mt-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[0.95] font-black tracking-[-0.02em] text-balance uppercase'>
                  {service.title}
                </h3>
                <p className='rich-text mt-5 text-[16px]/relaxed text-ash'>
                  <Rich text={service.body} />
                </p>

                {service.points.length > 0 && (
                  <ul className='mt-6 border-t border-rule'>
                    {service.points.map(point => (
                      <li key={point} className='flex items-start gap-3 border-b border-rule py-2.5 text-[15px] text-ink'>
                        <span aria-hidden className='mt-[9px] size-1.5 shrink-0 rounded-full bg-vermilion' />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}

                {service.proof.length > 0 && (
                  <p className='mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-8 font-mono text-[11px] tracking-[0.18em] text-ash uppercase'>
                    <span>Proof</span>
                    {service.proof.map(proof => (
                      <a
                        key={proof.label}
                        href={proof.href}
                        className='group/proof inline-flex items-center gap-1 text-ink underline decoration-vermilion decoration-2 underline-offset-4 transition-colors hover:text-vermilion'
                      >
                        {proof.label}
                        <ArrowDownRightIcon
                          aria-hidden
                          className='size-3.5 text-vermilion transition-transform group-hover/proof:translate-x-0.5 group-hover/proof:translate-y-0.5'
                          strokeWidth={2.2}
                        />
                      </a>
                    ))}
                  </p>
                )}
            </RevealItem>
          ))}
        </ol>
      </div>
    </section>
  )
}
