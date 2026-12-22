import { ArrowUpRightIcon, LockIcon } from 'lucide-react'
import { Reveal, RevealItem } from '@/components/reveal'
import type { Project } from '@/content'
import { asset } from '@/lib/asset'
import { Rich } from '@/lib/rich'
import { cn } from '@/lib/utils'

const pad = (value: number) => String(value).padStart(2, '0')

/** The source code row, shown when a project links its repository */
function SourceRow({ url }: { url: string }) {
  const label = url.replace(/^https?:\/\/(www\.)?github\.com\//, '').replace(/\/$/, '')

  return (
    <div className='grid grid-cols-[6.5rem_1fr] gap-4 border-b border-rule py-3.5'>
      <dt className='pt-[3px] font-mono text-[11px] tracking-[0.18em] text-ash uppercase'>Source</dt>
      <dd className='text-[15px] font-medium text-ink'>
        <a
          className='underline decoration-vermilion decoration-2 underline-offset-4 [overflow-wrap:anywhere] transition-colors hover:text-vermilion'
          href={url}
          target='_blank'
          rel='noreferrer'
        >
          {label}
          <span className='sr-only'> (opens in a new tab)</span>
        </a>
      </dd>
    </div>
  )
}

/** The live site on a sheet of desk paper: the desktop page in a browser frame, the phone page laid over it. */
function DeviceStage({ project }: { project: Project }) {
  const { desktop, mobile } = project.screens

  return (
    <div className='relative rounded-[14px] bg-sheet px-4 pt-4 pb-14 sm:px-8 sm:pt-8 sm:pb-20 lg:px-10 lg:pt-10 lg:pb-24'>
      <figure className='overflow-hidden rounded-[10px] border border-ink/15 bg-paper-hi shadow-[0_30px_60px_-32px_rgb(23_20_18/0.55)]'>
        <div aria-hidden className='flex items-center gap-3 border-b border-ink/10 px-3.5 py-2.5'>
          <span className='flex gap-1.5'>
            <i className='size-2.5 rounded-full border border-ink/30' />
            <i className='size-2.5 rounded-full border border-ink/30' />
            <i className='size-2.5 rounded-full border border-ink/30' />
          </span>
          <span className='mx-auto flex min-w-0 items-center gap-1.5 rounded-full bg-sheet px-3 py-1 font-mono text-[11px] text-ash'>
            <LockIcon className='size-3 shrink-0' strokeWidth={2.2} />
            <span className='truncate'>{project.domain}</span>
          </span>
          <span className='hidden w-[42px] sm:block' />
        </div>
        <img
          src={asset(desktop.src)}
          alt={desktop.alt}
          width={1200}
          height={750}
          loading='lazy'
          decoding='async'
          className='block h-auto w-full'
        />
      </figure>

      <figure className='absolute right-4 -bottom-5 w-[27%] max-w-[200px] sm:right-8 sm:-bottom-7 lg:right-10'>
        <div className='overflow-hidden rounded-[18px] border-[5px] border-ink bg-ink shadow-[0_28px_50px_-24px_rgb(23_20_18/0.6)] sm:rounded-[24px] sm:border-[6px]'>
          <img
            src={asset(mobile.src)}
            alt={mobile.alt}
            width={440}
            height={952}
            loading='lazy'
            decoding='async'
            className='block h-auto w-full'
          />
        </div>
      </figure>

      {project.brandMark?.src && (
        <figure className='absolute -top-5 -left-2 w-[22%] max-w-[150px] -rotate-[5deg] bg-paper-hi p-1.5 pb-6 shadow-[0_18px_36px_-18px_rgb(23_20_18/0.5)] sm:-top-7 sm:-left-5 sm:p-2 sm:pb-8'>
          <img
            src={asset(project.brandMark.src)}
            alt={project.brandMark.alt}
            width={300}
            height={296}
            loading='lazy'
            decoding='async'
            className='block h-auto w-full'
          />
        </figure>
      )}
    </div>
  )
}

/**
 * One case study, laid out like a magazine spread: a running header, the name in display type beside the live
 * site, the facts and stack, the four features in hairline columns, and the domain as one big link.
 * `flip` swaps the columns on wide screens so the spreads alternate down the page.
 */
export function ProjectCase({ project, index, flip = false }: { project: Project; index: number; flip?: boolean }) {
  const titleId = `${project.id}-title`

  return (
    <article id={project.id} aria-labelledby={titleId} className='scroll-mt-8 border-t border-ink pt-5 md:pt-6'>
      <Reveal
        distance={12}
        className='flex flex-wrap items-center justify-between gap-x-6 gap-y-3 font-mono text-[11px] tracking-[0.18em] uppercase'
      >
        <p className='text-ink'>
          <span className='text-vermilion'>{pad(index)}</span> · {project.kicker}
        </p>
        <div className='flex flex-wrap items-center gap-x-4 gap-y-2'>
          {project.context && (
            <p className='rounded-full border border-ink/20 px-3 py-1 text-ash'>{project.context}</p>
          )}
          <p className='inline-flex items-center gap-2.5 text-ink'>
            <span aria-hidden className='live-dot' />
            {project.status}
          </p>
        </div>
      </Reveal>

      <div className='mt-8 grid gap-12 md:mt-12 lg:grid-cols-12 lg:gap-x-14'>
        <Reveal className={cn('lg:col-span-5', flip && 'lg:order-2')}>
          <h3
            id={titleId}
            className='font-display text-[clamp(2.75rem,6.6vw,6rem)] leading-[0.86] font-black tracking-[-0.025em] break-words uppercase'
          >
            {project.name}
          </h3>
          <p className='rich-text mt-6 text-lg/relaxed text-ash md:mt-8 md:text-xl/relaxed'>
            <Rich text={project.overview} />
          </p>

          <dl className='mt-8 border-t border-rule'>
            {project.facts.map(fact => (
              <div key={fact.term} className='grid grid-cols-[6.5rem_1fr] gap-4 border-b border-rule py-3.5'>
                <dt className='pt-[3px] font-mono text-[11px] tracking-[0.18em] text-ash uppercase'>{fact.term}</dt>
                <dd className='rich-text text-[15px] font-medium text-ink'>
                  <Rich text={fact.detail} />
                </dd>
              </div>
            ))}
            {project.sourceUrl && <SourceRow url={project.sourceUrl} />}
          </dl>

          <ul aria-label='Tech stack' className='mt-6 flex flex-wrap gap-2'>
            {project.stack.map(item => (
              <li
                key={item}
                className='rounded-full border border-ink/20 px-3 py-1 text-[13px] font-medium whitespace-nowrap text-ink'
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className={cn('lg:col-span-7', flip && 'lg:order-1')}>
          <DeviceStage project={project} />
        </Reveal>
      </div>

      <div className='mt-16 md:mt-24'>
        <h4 className='font-mono text-[11px] tracking-[0.2em] text-ash uppercase'>{project.featuresTitle}</h4>
        <ol className='mt-5 grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-4'>
          {project.features.map((feature, index) => (
            <RevealItem key={`${feature.title}-${index}`} delay={index * 0.06} className='border-t border-ink pt-5'>
              <span aria-hidden className='font-mono text-[11px] tracking-[0.18em] text-vermilion'>
                F.{pad(index + 1)}
              </span>
              <h5 className='mt-3 text-lg leading-snug font-semibold text-balance text-ink'>{feature.title}</h5>
              <p className='rich-text mt-3 text-[15px]/relaxed text-ash'>
                <Rich text={feature.body} />
              </p>
            </RevealItem>
          ))}
        </ol>
      </div>

      <a
        href={project.url}
        target='_blank'
        rel='noreferrer'
        className='group/launch relative isolate mt-14 flex items-center justify-between gap-6 overflow-hidden border-y border-ink px-4 py-6 text-ink transition-colors duration-500 ease-ink hover:text-paper-hi focus-visible:text-paper-hi md:mt-20 md:px-6 md:py-8'
      >
        <span
          aria-hidden
          className='absolute inset-0 -z-10 origin-bottom scale-y-0 bg-ink transition-transform duration-600 ease-ink group-hover/launch:scale-y-100 group-focus-visible/launch:scale-y-100 motion-reduce:transition-none'
        />
        <span className='min-w-0'>
          <span className='block font-mono text-[11px] tracking-[0.2em] text-ash uppercase transition-colors duration-500 group-hover/launch:text-paper/70 group-focus-visible/launch:text-paper/70'>
            Visit the live site
          </span>
          <span className='mt-2 block font-display text-[clamp(1.5rem,6.2vw,5.5rem)] leading-[0.95] font-black tracking-[-0.03em] [overflow-wrap:anywhere]'>
            {project.domain}
          </span>
        </span>
        <span
          aria-hidden
          className='relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full bg-vermilion text-paper-hi sm:size-16 md:size-20'
        >
          <ArrowUpRightIcon
            strokeWidth={2}
            className='absolute size-[40%] transition-transform duration-500 ease-ink group-hover/launch:translate-x-[160%] group-hover/launch:-translate-y-[160%] group-focus-visible/launch:translate-x-[160%] group-focus-visible/launch:-translate-y-[160%]'
          />
          <ArrowUpRightIcon
            strokeWidth={2}
            className='absolute size-[40%] -translate-x-[160%] translate-y-[160%] transition-transform duration-500 ease-ink group-hover/launch:translate-x-0 group-hover/launch:translate-y-0 group-focus-visible/launch:translate-x-0 group-focus-visible/launch:translate-y-0'
          />
        </span>
        <span className='sr-only'> (opens in a new tab)</span>
      </a>
    </article>
  )
}
