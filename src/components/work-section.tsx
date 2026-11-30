import { ProjectCase } from '@/components/project-case'
import { Reveal } from '@/components/reveal'
import { Accent, SectionHeader } from '@/components/section-header'
import { PROJECTS, WORK } from '@/content/portfolio'

/** 01 / Selected Work: the three case studies, alternating sides, then what is on the bench now. */
export function WorkSection() {
  return (
    <section id='work' aria-labelledby='work-title'>
      <div className='page-wrap py-24 md:py-32'>
        <SectionHeader
          index='01'
          id='work-title'
          title={
            <>
              Selected <Accent>Work</Accent>
            </>
          }
          readout={WORK.readout}
        />

        <div className='space-y-28 md:space-y-40'>
          {PROJECTS.map((project, index) => (
            <ProjectCase key={project.id} project={project} flip={index % 2 === 1} />
          ))}
        </div>

        <Reveal>
          <aside
            aria-label='Active builds'
            className='mt-24 grid gap-4 rounded-[14px] border border-dashed border-ink/35 p-6 md:mt-32 md:grid-cols-[auto_1fr] md:items-center md:gap-12 md:p-8'
          >
            <p className='inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] text-ink uppercase'>
              <span aria-hidden className='live-dot' />
              Active builds
            </p>
            <p className='text-lg/relaxed text-ash md:text-xl/relaxed'>{WORK.activeBuilds}</p>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}
