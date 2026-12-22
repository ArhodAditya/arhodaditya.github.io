import { Fragment, type ReactNode } from 'react'
import { ArrowRightIcon, AwardIcon, CpuIcon, DatabaseIcon, LayoutPanelLeftIcon, MegaphoneIcon } from 'lucide-react'
import { LiveClock } from '@/components/live-clock'
import { Reveal } from '@/components/reveal'
import { Accent, SectionHeader } from '@/components/section-header'
import { InkLink } from '@/components/ui/ink-link'
import { useContent } from '@/content/context'
import { asset } from '@/lib/asset'
import { Rich } from '@/lib/rich'
import { cn } from '@/lib/utils'

const pad = (value: number) => String(value).padStart(2, '0')

const SKILL_ICONS = { layout: LayoutPanelLeftIcon, database: DatabaseIcon, megaphone: MegaphoneIcon, cpu: CpuIcon }

/** A sub-section title inside About: number in vermilion, title in display type, readout to the right */
function SubHeader({ id, index, title, readout }: { id: string; index: string; title: string; readout: string }) {
  return (
    <Reveal className='mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-ink pb-5 md:mb-10'>
      <h3
        id={id}
        className='font-display text-[clamp(1.875rem,4.4vw,3.5rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase'
      >
        <span className='text-vermilion'>{index}</span> {title}
      </h3>
      <p className='font-mono text-[11px] tracking-[0.2em] text-ash uppercase'>{readout}</p>
    </Reveal>
  )
}

/**
 * At a glance, typed up on a sheet like the hero's short-version card: where, when (a live clock), what Aditya is open to and
 * what he is doing now, with a stamp that says he is available.
 */
function Glance() {
  const { about, hero, profile } = useContent()
  const rows: [string, ReactNode][] = about.glance.map(row => [
    row.term,
    row.detail === '{clock}' ? (
      <>
        <LiveClock /> {profile.timeZoneLabel}
      </>
    ) : (
      <Rich text={row.detail} />
    ),
  ])

  return (
    <div className='relative -rotate-[1.2deg] rounded-[4px] bg-paper-hi px-6 pt-6 pb-4 shadow-[0_26px_50px_-26px_rgb(23_20_18/0.5)] sm:px-8 sm:pt-7'>
      <p className='font-mono text-[11px] tracking-[0.24em] text-ash uppercase'>At a glance</p>
      <p className='absolute top-4 right-4 grid size-[78px] rotate-12 place-items-center rounded-full border-2 border-vermilion text-center text-[10px] leading-tight font-bold tracking-[0.14em] text-vermilion uppercase'>
        <span>{hero.status.label}</span>
      </p>
      <dl className='mt-10 font-mono text-[13px] sm:text-[14px]'>
        {rows.map(([term, detail], index) => (
          <div
            key={`${term}-${index}`}
            className='flex items-baseline justify-between gap-4 border-b border-dashed border-ink/15 py-3 last:border-b-0'
          >
            <dt className='shrink-0 text-ash'>{term}</dt>
            <dd className='text-right text-ink'>{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function SkillsBlock({ index }: { index: string }) {
  const { about } = useContent()
  const groups = about.skills
  const total = groups.reduce((sum, group) => sum + group.items.length, 0)
  if (groups.length === 0) return null

  return (
    <div id='skills' className='mt-28 md:mt-36'>
      <SubHeader id='skills-title' index={index} title={about.skillsTitle} readout={`${groups.length} areas · ${total} skills`} />

      <div className='grid sm:grid-cols-2 xl:grid-cols-4'>
        {groups.map((group, i) => {
          const Icon = SKILL_ICONS[group.icon] ?? CpuIcon

          return (
            <Reveal
              key={`${group.title}-${i}`}
              delay={i * 0.08}
              className={cn(
                'border-b border-rule pt-6 pb-10 sm:px-6 sm:pt-2 xl:border-b-0 xl:px-7',
                i % 2 === 1 && 'sm:border-l',
                i > 0 && 'xl:border-l',
                i % 2 === 0 && 'sm:pl-0',
                i === 0 && 'xl:pl-0',
                i === groups.length - 1 && 'xl:pr-0',
              )}
            >
              <div className='flex items-center justify-between'>
                <Icon aria-hidden className='size-6 text-vermilion' strokeWidth={1.6} />
                <span aria-hidden className='font-mono text-[11px] tracking-[0.2em] text-ash'>
                  {pad(group.items.length)}
                </span>
              </div>
              <h4 className='mt-6 font-display text-[1.375rem] leading-none font-black tracking-[-0.01em] uppercase lg:text-2xl'>
                {group.title}
              </h4>
              <ul className='mt-5 border-t border-rule'>
                {group.items.map(item => (
                  <li key={item} className='border-b border-rule py-2.5 text-[15px] text-ink'>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}

function EducationBlock({ index }: { index: string }) {
  const { education } = useContent()
  const hasCerts = education.certifications.length > 0

  return (
    <div id='education' className='mt-28 md:mt-36'>
      <SubHeader id='education-title' index={index} title={education.title} readout={`${education.degree.split(' in ')[0]} · ${education.status}`} />

      <div className='grid gap-14 lg:grid-cols-12 lg:gap-x-14'>
        <Reveal className={hasCerts ? 'lg:col-span-8' : 'lg:col-span-12'}>
          <div className='flex flex-wrap items-center gap-x-5 gap-y-3'>
            <p className='flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase'>
              <span className='sr-only'>{`Credit transfer from ${education.path.from} to ${education.path.to}`}</span>
              <span aria-hidden className='text-ash'>
                Path
              </span>
              <span aria-hidden className='rounded-full border border-ink/25 px-2.5 py-1 text-ash'>
                {education.path.from}
              </span>
              <ArrowRightIcon aria-hidden className='size-4 text-vermilion' strokeWidth={2} />
              <span aria-hidden className='rounded-full bg-ink px-2.5 py-1 text-paper-hi'>
                {education.path.to}
              </span>
            </p>
            <p className='inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-ink uppercase'>
              <span aria-hidden className='live-dot' />
              {education.status}
            </p>
          </div>

          <h4 className='mt-8 font-display text-[clamp(1.875rem,4vw,3.25rem)] leading-[0.94] font-black tracking-[-0.02em] text-balance uppercase'>
            {education.degree}
          </h4>
          <p className='mt-5 text-lg font-medium text-ink'>{education.school}</p>
          <p className='mt-2 max-w-2xl text-[15px]/relaxed text-ash'>{education.note}</p>

          <h5 className='mt-9 font-mono text-[11px] tracking-[0.2em] text-ash uppercase'>Focus areas</h5>
          <ul className='mt-3 flex flex-wrap gap-2'>
            {education.focus.map(area => (
              <li key={area} className='rounded-full border border-ink/20 px-3 py-1 text-[13px] font-medium text-ink'>
                {area}
              </li>
            ))}
          </ul>
        </Reveal>

        {hasCerts && (
        <Reveal delay={0.1} className='lg:col-span-4'>
          <h4 className='font-mono text-[11px] tracking-[0.2em] text-ash uppercase'>Certifications</h4>
          <ul className='mt-3 border-t border-rule'>
            {education.certifications.map(cert => {
              return (
                <li key={cert.name} className='flex items-center gap-4 border-b border-rule py-5'>
                  <span aria-hidden className='grid size-11 shrink-0 place-items-center rounded-full bg-sheet text-vermilion'>
                    <AwardIcon className='size-5' strokeWidth={1.7} />
                  </span>
                  <span>
                    <span className='block text-[17px] font-semibold text-ink'>{cert.name}</span>
                    <span className='mt-0.5 block font-mono text-[11px] tracking-[0.18em] text-ash uppercase'>
                      {cert.meta}
                    </span>
                  </span>
                </li>
              )
            })}
          </ul>
        </Reveal>
        )}
      </div>
    </div>
  )
}

/** About: who and where, at a glance, the skills, then education. */
export function AboutSection({ index }: { index: string }) {
  const { about, profile } = useContent()

  return (
    <section id='about' aria-labelledby='about-title' className='border-t border-rule'>
      <div className='page-wrap py-24 md:py-32'>
        <SectionHeader
          index={index}
          id='about-title'
          title={
            <>
              {about.title} <Accent>{about.accent}</Accent>
            </>
          }
          readout={about.readout}
        />

        <div className='grid gap-16 lg:grid-cols-12 lg:gap-x-14'>
          <Reveal className='lg:col-span-7'>
            <p className='inline-flex items-start gap-3 rounded-[18px] border border-ink/20 px-4 py-2 text-[13px] leading-snug font-medium text-ink'>
              <span aria-hidden className='live-dot mt-[5px] shrink-0' />
              {profile.availability}
            </p>

            <p className='rich-text mt-8 text-[clamp(1.375rem,2.3vw,2rem)] leading-[1.4] font-light text-pretty text-ink'>
              <Rich text={about.bio} />
            </p>

            <ul
              aria-label='Roles'
              className='mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] font-medium tracking-[0.16em] text-ink uppercase'
            >
              {profile.roles.map((role, i) => (
                <Fragment key={role}>
                  {i > 0 && (
                    <li aria-hidden className='text-vermilion'>
                      /
                    </li>
                  )}
                  <li>{role}</li>
                </Fragment>
              ))}
            </ul>

            <div className='mt-10 flex flex-wrap gap-3'>
              <InkLink href='#contact'>Start a project</InkLink>
              {profile.resume && (
                <InkLink href={asset(profile.resume)} download arrow='down'>
                  Download CV
                </InkLink>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.12} className='lg:col-span-5 lg:pt-2'>
            <Glance />
          </Reveal>
        </div>

        <SkillsBlock index={`${index}.1`} />
        <EducationBlock index={`${index}.2`} />
      </div>
    </section>
  )
}
