import type { ReactNode } from 'react'
import { m } from 'motion/react'
import { Reveal } from '@/components/reveal'
import { INK_EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  /** The section number, e.g. "01" */
  index: string
  /** id of the heading, for the section's aria-labelledby */
  id: string
  /** The big display title; wrap the accent word in <Accent> */
  title: ReactNode
  /** A short readout at the end of the rule, e.g. "3 projects · all live" */
  readout?: string
  tone?: 'ink' | 'paper'
  className?: string
}

/** The accent word of a display title, in vermilion like ADITYA in the hero */
export const Accent = ({ children }: { children: ReactNode }) => <span className='text-vermilion'>{children}</span>

/**
 * A section's masthead: its number, a hairline running to a readout, and the title in the hero's display type.
 * The title rises out of a mask the first time it scrolls into view, as the letters of the name do in the hero.
 */
export function SectionHeader({ index, id, title, readout, tone = 'ink', className }: SectionHeaderProps) {
  const onInk = tone === 'paper'

  return (
    <header className={cn('mb-14 md:mb-20', className)}>
      <Reveal
        distance={12}
        aria-hidden
        className={cn(
          'flex items-center gap-4 font-mono text-[11px] tracking-[0.2em] uppercase',
          onInk ? 'text-paper/60' : 'text-ash',
        )}
      >
        <span className='text-vermilion'>{index} /</span>
        <span className={cn('h-px flex-1', onInk ? 'bg-paper/20' : 'bg-rule')} />
        {readout && <span>{readout}</span>}
      </Reveal>

      {/* The heading watches the viewport, since its title starts hidden below the mask where nothing can see it */}
      <m.h2
        id={id}
        initial='hidden'
        whileInView='shown'
        viewport={{ once: true, margin: '0px 0px -8% 0px' }}
        className='mt-6 overflow-hidden font-display text-[clamp(3rem,10.4vw,9.25rem)] leading-[0.84] font-black tracking-[-0.025em] uppercase md:mt-8'
      >
        <span className='sr-only'>{index} / </span>
        <m.span
          className='block'
          variants={{ hidden: { y: '105%' }, shown: { y: '0%' } }}
          transition={{ duration: 1.05, ease: INK_EASE }}
        >
          {title}
        </m.span>
      </m.h2>
    </header>
  )
}
