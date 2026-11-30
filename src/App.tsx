import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'
import { StackTicker } from '@/components/stack-ticker'
import Elias from '@/components/ui/elias-author-hero'
import { WorkSection } from '@/components/work-section'
import { WritingSection } from '@/components/writing-section'
import { HERO_DATA } from '@/content/hero'
import { CORE_STACK } from '@/content/portfolio'

/**
 * The page: the Elias hero (it renders its own full-viewport <main> and navbar), then the portfolio below it.
 * Content lives in src/content: hero.ts for the hero, portfolio.tsx for the sections, site.ts for links.
 */
export default function App() {
  return (
    <>
      <a
        href='#work'
        className='sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper-hi'
      >
        Skip to selected work
      </a>

      <Elias {...HERO_DATA} />

      {/* Below the hero, motion follows the visitor's reduced-motion setting */}
      <MotionConfig reducedMotion='user'>
        <LazyMotion features={domAnimation}>
          <StackTicker items={CORE_STACK} />
          <WorkSection />
          <AboutSection />
          <WritingSection />
          <ContactSection />
          <SiteFooter />
        </LazyMotion>
      </MotionConfig>
    </>
  )
}
