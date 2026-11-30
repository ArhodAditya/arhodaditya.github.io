import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { ArrowDownIcon, ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * The hero's ink button, for the rest of the page: an outlined pill with a vermilion disc. On hover or keyboard
 * focus ink floods the pill outward from the disc, the label turns to paper, and the arrow leaves its disc as a
 * fresh one slides in. tone="paper" is the same button for the ink-coloured Contact section.
 */

const ARROWS = {
  right: {
    Icon: ArrowRightIcon,
    out: 'group-hover/ink:translate-x-[160%] group-focus-visible/ink:translate-x-[160%]',
    in: '-translate-x-[160%] group-hover/ink:translate-x-0 group-focus-visible/ink:translate-x-0',
  },
  'up-right': {
    Icon: ArrowUpRightIcon,
    out: 'group-hover/ink:translate-x-[160%] group-hover/ink:-translate-y-[160%] group-focus-visible/ink:translate-x-[160%] group-focus-visible/ink:-translate-y-[160%]',
    in: '-translate-x-[160%] translate-y-[160%] group-hover/ink:translate-x-0 group-hover/ink:translate-y-0 group-focus-visible/ink:translate-x-0 group-focus-visible/ink:translate-y-0',
  },
  down: {
    Icon: ArrowDownIcon,
    out: 'group-hover/ink:translate-y-[160%] group-focus-visible/ink:translate-y-[160%]',
    in: '-translate-y-[160%] group-hover/ink:translate-y-0 group-focus-visible/ink:translate-y-0',
  },
} as const

const TONES = {
  ink: {
    pill: 'border-ink/40 text-ink hover:border-ink hover:text-paper-hi focus-visible:border-ink focus-visible:text-paper-hi',
    flood: 'bg-ink',
  },
  paper: {
    pill: 'border-paper/35 text-paper hover:border-paper hover:text-ink focus-visible:border-paper focus-visible:text-ink',
    flood: 'bg-paper',
  },
} as const

export interface InkLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  children: ReactNode
  arrow?: keyof typeof ARROWS
  tone?: keyof typeof TONES
  size?: 'md' | 'lg'
  /** Opens in a new tab, with the rel and screen-reader hint that needs */
  external?: boolean
}

export function InkLink({
  children,
  arrow = 'right',
  tone = 'ink',
  size = 'md',
  external = false,
  className,
  ...props
}: InkLinkProps) {
  const { Icon, out, in: enter } = ARROWS[arrow]
  const arrowClass = 'absolute size-[42%] transition-transform duration-500 ease-ink motion-reduce:transition-none'

  return (
    <a
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      {...props}
      className={cn(
        'group/ink relative isolate inline-flex items-center overflow-hidden rounded-full border font-semibold whitespace-nowrap uppercase transition-[color,border-color] duration-400 ease-ink',
        size === 'md' ? 'h-12 gap-3.5 pr-[5px] pl-5 text-[12.5px] tracking-[0.08em]' : 'h-14 gap-4 pr-[6px] pl-6 text-[13.5px] tracking-[0.08em]',
        TONES[tone].pill,
        className,
      )}
    >
      {/* The ink: a dot behind the disc that grows to fill the pill */}
      <span
        aria-hidden
        className={cn(
          'absolute top-1/2 -z-10 -translate-y-1/2 scale-0 rounded-full transition-transform duration-650 ease-ink group-hover/ink:scale-[16] group-focus-visible/ink:scale-[16] motion-reduce:transition-none',
          size === 'md' ? 'right-[5px] size-9' : 'right-[6px] size-11',
          TONES[tone].flood,
        )}
      />
      <span>{children}</span>
      <span
        aria-hidden
        className={cn(
          'relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-vermilion text-paper-hi transition-transform duration-400 ease-ink group-hover/ink:scale-106',
          size === 'md' ? 'size-9' : 'size-11',
        )}
      >
        <Icon className={cn(arrowClass, out)} strokeWidth={2} />
        <Icon className={cn(arrowClass, enter)} strokeWidth={2} />
      </span>
      {external && <span className='sr-only'> (opens in a new tab)</span>}
    </a>
  )
}
