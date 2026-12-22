import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { useMemo } from 'react'
import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { ExperienceSection } from '@/components/experience-section'
import { ServicesSection } from '@/components/services-section'
import { SiteFooter } from '@/components/site-footer'
import { StackTicker } from '@/components/stack-ticker'
import Elias from '@/components/ui/elias-author-hero'
import { WorkSection } from '@/components/work-section'
import { WritingSection } from '@/components/writing-section'
import { useContent } from '@/content/context'
import { buildHeroProps } from '@/content/hero'

const pad = (value: number) => String(value).padStart(2, '0')

/**
 * The page: the Elias hero (it renders its own full-viewport <main> and navbar), then the portfolio below it.
 * Every word comes from src/content/content.json, which the editor at /admin/ edits.
 */
export default function App() {
  const content = useContent()
  const hero = useMemo(() => buildHeroProps(content), [content])

  // Sections number themselves in order, skipping any the content leaves empty
  const sections = [
    content.services.items.length > 0 && 'services',
    'work',
    content.experience.items.length > 0 && 'experience',
    'about',
    content.writing.articles.length > 0 && 'writing',
    'contact',
  ].filter(Boolean) as string[]
  const n = (id: string) => pad(sections.indexOf(id) + 1)

  return (
    <>
      <a
        href='#work'
        className='sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper-hi'
      >
        Skip to selected work
      </a>

      <Elias {...hero} />

      {/* Below the hero, motion follows the visitor's reduced-motion setting */}
      <MotionConfig reducedMotion='user'>
        <LazyMotion features={domAnimation}>
          <StackTicker />
          <ServicesSection index={n('services')} />
          <WorkSection index={n('work')} />
          <ExperienceSection index={n('experience')} />
          <AboutSection index={n('about')} />
          <WritingSection index={n('writing')} />
          <ContactSection index={n('contact')} />
          <SiteFooter />
        </LazyMotion>
      </MotionConfig>
    </>
  )
}
