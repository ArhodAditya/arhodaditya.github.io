import { m, type HTMLMotionProps } from 'motion/react'
import { INK_EASE } from '@/lib/motion'

type RevealProps< T extends 'div' | 'li' > = HTMLMotionProps< T > & {
  delay?: number
  /** How far it rises into place, in px */
  distance?: number
}

const enter = (delay: number, distance: number) => ({
  initial: { opacity: 0, y: distance },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -10% 0px' },
  transition: { duration: 0.9, ease: INK_EASE, delay },
})

/** Fades and lifts its content into place the first time it scrolls into view. */
export function Reveal({ delay = 0, distance = 28, ...props }: RevealProps< 'div' >) {
  return <m.div {...enter(delay, distance)} {...props} />
}

/** Reveal, as a list item */
export function RevealItem({ delay = 0, distance = 28, ...props }: RevealProps< 'li' >) {
  return <m.li {...enter(delay, distance)} {...props} />
}
