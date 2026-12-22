import { Fragment } from 'react'
import { useContent } from '@/content/context'

/**
 * The core stack as a slow masthead ticker under the hero, set in the hero's display type with vermilion slashes.
 * It pauses on hover and stands still for visitors who prefer reduced motion.
 */
export function StackTicker() {
  const items = useContent().ticker
  if (items.length === 0) return null

  return (
    <div className='overflow-hidden border-y border-ink bg-paper py-4 [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] md:py-5'>
      <div className='flex w-max animate-ticker hover:[animation-play-state:paused] motion-reduce:animate-none'>
        {[0, 1].map(copy => (
          <ul
            key={copy}
            aria-label={copy === 0 ? 'What I work with' : undefined}
            aria-hidden={copy === 1 || undefined}
            className='flex shrink-0 items-center'
          >
            {items.map((item, index) => (
              <Fragment key={`${item}-${index}`}>
                <li className='px-5 font-display text-[clamp(1.375rem,2.5vw,2.125rem)] leading-none font-black tracking-[-0.015em] whitespace-nowrap text-ink uppercase md:px-7'>
                  {item}
                </li>
                <li aria-hidden className='font-display text-[clamp(1.375rem,2.5vw,2.125rem)] leading-none font-black text-vermilion'>
                  /
                </li>
              </Fragment>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
