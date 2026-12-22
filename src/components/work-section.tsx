import { ArrowUpRightIcon } from 'lucide-react'
import { ProjectCase } from '@/components/project-case'
import { Reveal } from '@/components/reveal'
import { Accent, SectionHeader } from '@/components/section-header'
import type { Project } from '@/content'
import { useContent } from '@/content/context'
import { asset } from '@/lib/asset'
import { Rich } from '@/lib/rich'

/** A smaller project, for the "More work" row: screenshot, what it is, the stack and its links. */
function CompactProject({ project }: { project: Project }) {
  return (
    <article id={project.id} aria-labelledby={`${project.id}-title`} className='scroll-mt-8'>
      <div className='grid gap-8 rounded-[14px] border border-ink/15 bg-paper-hi p-5 sm:p-7 md:grid-cols-12 md:gap-10 lg:p-9'>
        <div className='md:col-span-5'>
          <div className='overflow-hidden rounded-[10px] border border-ink/10 bg-sheet'>
            <img
              src={asset(project.screens.desktop.src)}
              alt={project.screens.desktop.alt}
              width={1200}
              height={750}
              loading='lazy'
              decoding='async'
              className='block h-auto w-full'
            />
          </div>
        </div>

        <div className='flex flex-col md:col-span-7'>
          <p className='flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.18em] text-ash uppercase'>
            <span className='text-ink'>{project.kicker}</span>
            {project.context && <span>{project.context}</span>}
            <span className='inline-flex items-center gap-2 text-ink'>
              <span aria-hidden className='live-dot' />
              {project.status}
            </span>
          </p>
          <h3
            id={`${project.id}-title`}
            className='mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase'
          >
            {project.name}
          </h3>
          <p className='rich-text mt-4 text-[16px]/relaxed text-ash'>
            <Rich text={project.overview} />
          </p>

          {project.features.length > 0 && (
            <ul className='mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2'>
              {project.features.map((feature, index) => (
                <li key={`${feature.title}-${index}`} className='border-t border-rule pt-3'>
                  <span className='block text-[15px] font-semibold text-ink'>{feature.title}</span>
                  <span className='rich-text mt-1 block text-[14px]/relaxed text-ash'>
                    <Rich text={feature.body} />
                  </span>
                </li>
              ))}
            </ul>
          )}

          <ul aria-label='Tech stack' className='mt-6 flex flex-wrap gap-2'>
            {project.stack.map(item => (
              <li key={item} className='rounded-full border border-ink/20 px-3 py-1 text-[13px] font-medium text-ink'>
                {item}
              </li>
            ))}
          </ul>

          <p className='mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-7 text-[15px] font-semibold'>
            {project.url && (
              <a
                href={project.url}
                target='_blank'
                rel='noreferrer'
                className='inline-flex items-center gap-1.5 text-ink underline decoration-vermilion decoration-2 underline-offset-4 transition-colors hover:text-vermilion'
              >
                {project.domain || 'Live site'}
                <ArrowUpRightIcon aria-hidden className='size-4 text-vermilion' strokeWidth={2.2} />
                <span className='sr-only'> (opens in a new tab)</span>
              </a>
            )}
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target='_blank'
                rel='noreferrer'
                className='inline-flex items-center gap-1.5 text-ink underline decoration-vermilion decoration-2 underline-offset-4 transition-colors hover:text-vermilion'
              >
                Source code
                <ArrowUpRightIcon aria-hidden className='size-4 text-vermilion' strokeWidth={2.2} />
                <span className='sr-only'> (opens in a new tab)</span>
              </a>
            )}
          </p>
        </div>
      </div>
    </article>
  )
}

/** Selected Work: the featured case studies as full spreads, alternating sides, then the smaller projects. */
export function WorkSection({ index }: { index: string }) {
  const { work } = useContent()
  const featured = work.projects.filter(project => project.featured)
  const more = work.projects.filter(project => !project.featured)
  const live = work.projects.filter(project => /live/i.test(project.status)).length

  return (
    <section id='work' aria-labelledby='work-title' className='border-t border-rule'>
      <div className='page-wrap py-24 md:py-32'>
        <SectionHeader
          index={index}
          id='work-title'
          title={
            <>
              {work.title} <Accent>{work.accent}</Accent>
            </>
          }
          readout={`${work.projects.length} projects · ${live === work.projects.length ? 'all live' : `${live} live`}`}
        />

        <div className='space-y-28 md:space-y-40'>
          {featured.map((project, i) => (
            <ProjectCase key={project.id} project={project} index={i + 1} flip={i % 2 === 1} />
          ))}
        </div>

        {more.length > 0 && (
          <div className='mt-28 md:mt-40'>
            <Reveal className='mb-8 flex items-center gap-4 font-mono text-[11px] tracking-[0.2em] text-ash uppercase md:mb-10'>
              <span className='text-ink'>{work.moreTitle}</span>
              <span className='h-px flex-1 bg-rule' />
            </Reveal>
            <div className='space-y-8'>
              {more.map(project => (
                <Reveal key={project.id}>
                  <CompactProject project={project} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
