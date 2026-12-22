import { ArrowUpRightIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Accent, SectionHeader } from '@/components/section-header'
import type { Article } from '@/content'
import { useContent } from '@/content/context'

/** The article's tactics board, redrawn in ink hairlines with vermilion runs that march on hover */
function TacticsBoard() {
  return (
    <svg viewBox='0 0 400 260' aria-hidden='true' focusable='false' className='h-auto w-full'>
      <g fill='none' stroke='currentColor' strokeWidth='1.5' className='text-ink/25'>
        <rect x='12' y='12' width='376' height='236' rx='6' />
        <line x1='200' y1='12' x2='200' y2='248' />
        <circle cx='200' cy='130' r='34' />
        <rect x='12' y='72' width='58' height='116' />
        <rect x='12' y='106' width='22' height='48' />
        <path d='M70 109A28 28 0 0 1 70 151' />
        <rect x='330' y='72' width='58' height='116' />
        <rect x='366' y='106' width='22' height='48' />
        <path d='M330 109A28 28 0 0 0 330 151' />
      </g>
      <g
        fill='none'
        stroke='var(--color-vermilion)'
        strokeWidth='2.5'
        strokeLinecap='round'
        className='[stroke-dasharray:7_8] group-hover/article:animate-[march_0.9s_linear_infinite] motion-reduce:animate-none'
      >
        <path d='M96 182 Q150 140 214 156 T300 112' />
        <path d='M120 70 Q190 40 262 64' />
      </g>
      <g fill='var(--color-vermilion)'>
        <path d='M300 112l-12 1 7 9z' />
        <path d='M262 64l-11-4 2 10z' />
      </g>
      <g fill='var(--color-paper-hi)' stroke='var(--color-ink)' strokeWidth='2'>
        <circle cx='96' cy='182' r='7' />
        <circle cx='120' cy='70' r='7' />
        <circle cx='160' cy='130' r='7' />
        <circle cx='62' cy='130' r='7' />
      </g>
      <path
        d='M282 172l10 10M292 172l-10 10M318 90l10 10M328 90l-10 10M342 140l10 10M352 140l-10 10'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        className='text-ink/55'
      />
    </svg>
  )
}

function formatDate(iso: string) {
  const date = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function ArticleCard({ article }: { article: Article }) {
  return (
    <Reveal>
          <article className='group/article relative grid overflow-hidden rounded-[14px] border border-ink/15 bg-paper-hi transition-shadow duration-500 ease-ink hover:shadow-[0_30px_60px_-34px_rgb(23_20_18/0.45)] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-vermilion lg:grid-cols-12'>
            <div className='flex flex-col p-6 sm:p-10 lg:col-span-7 lg:p-14'>
              <p className='font-mono text-[11px] tracking-[0.2em] text-ash uppercase'>
                {article.kicker} {article.source && <span className='tracking-normal normal-case'>({article.source})</span>}
              </p>
              <h3 className='mt-6 font-display text-[clamp(2rem,4.6vw,4.25rem)] leading-[0.92] font-black tracking-[-0.02em] text-balance uppercase'>
                <a
                  href={article.url}
                  target='_blank'
                  rel='noreferrer'
                  className='decoration-vermilion decoration-[3px] underline-offset-[6px] group-hover/article:underline after:absolute after:inset-0 focus-visible:outline-none'
                >
                  {article.title}
                  <span className='sr-only'> (opens in a new tab)</span>
                </a>
              </h3>
              <p className='mt-6 max-w-xl text-lg/relaxed text-ash'>{article.description}</p>
              <p
                aria-hidden
                className='mt-10 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-ink uppercase lg:mt-auto lg:pt-12'
              >
                Read article
                <span className='relative grid size-9 place-items-center overflow-hidden rounded-full bg-vermilion text-paper-hi'>
                  <ArrowUpRightIcon
                    strokeWidth={2}
                    className='absolute size-[42%] transition-transform duration-500 ease-ink group-hover/article:translate-x-[160%] group-hover/article:-translate-y-[160%]'
                  />
                  <ArrowUpRightIcon
                    strokeWidth={2}
                    className='absolute size-[42%] -translate-x-[160%] translate-y-[160%] transition-transform duration-500 ease-ink group-hover/article:translate-x-0 group-hover/article:translate-y-0'
                  />
                </span>
              </p>
            </div>

            <div aria-hidden className='relative flex flex-col justify-center gap-4 bg-sheet p-6 sm:p-10 lg:col-span-5'>
              <TacticsBoard />
              <span className='font-mono text-[11px] tracking-[0.2em] text-ash uppercase'>{article.boardLabel}</span>
            </div>
          </article>
    </Reveal>
  )
}

/** Featured Writing: long reads, each card a link to the article. */
export function WritingSection({ index }: { index: string }) {
  const { writing } = useContent()
  if (writing.articles.length === 0) return null
  const latest = writing.articles[0]?.published

  return (
    <section id='writing' aria-labelledby='writing-title' className='border-t border-rule'>
      <div className='page-wrap py-24 md:py-32'>
        <SectionHeader
          index={index}
          id='writing-title'
          title={
            <>
              {writing.title} <Accent>{writing.accent}</Accent>
            </>
          }
          readout={latest ? `Latest · ${formatDate(latest)}` : `${writing.articles.length} articles`}
        />

        <div className='space-y-8'>
          {writing.articles.map((article, i) => (
            <ArticleCard key={`${article.url}-${i}`} article={article} />
          ))}
        </div>
      </div>
    </section>
  )
}
