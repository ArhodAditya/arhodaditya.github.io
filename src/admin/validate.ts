import type { SiteContent } from '@/content'

export interface Problem {
  section: string
  message: string
}

const isUrl = (value: string) => /^https?:\/\/\S+\.\S+/.test(value)

/** Checks the draft for things that would break the page or look broken, before it can be published */
export function validate(content: SiteContent): Problem[] {
  const problems: Problem[] = []
  const add = (section: string, message: string) => problems.push({ section, message })

  if (!content.profile.name.trim()) add('profile', 'Your full name is empty.')
  if (!content.profile.firstName.trim()) add('profile', 'Your first name is empty.')
  if (!/^\S+@\S+\.\S+$/.test(content.profile.email)) add('profile', 'Your email address doesn’t look right.')
  content.profile.socials.forEach(social => {
    if (!isUrl(social.href)) add('profile', `The ${social.label || 'social'} link should start with https://`)
  })

  if (!content.seo.title.trim()) add('seo', 'The page title is empty.')
  if (!content.seo.description.trim()) add('seo', 'The page description is empty.')

  if (content.hero.brief.facts.length === 0) add('hero', 'Add at least one fact to the “Short version” card.')
  if (content.hero.brief.facts.length > 5) add('hero', 'The “Short version” card fits four facts best, five at most.')

  const ids = new Set<string>()
  content.work.projects.forEach((project, index) => {
    const name = project.name.trim() || `Project ${index + 1}`
    if (!project.name.trim()) add('work', `Project ${index + 1} has no name.`)
    if (!/^[a-z0-9][a-z0-9-]*$/.test(project.id)) add('work', `${name}: the link id should be lowercase letters, numbers and dashes.`)
    if (ids.has(project.id)) add('work', `${name}: another project already uses the link id “${project.id}”.`)
    ids.add(project.id)
    if (project.url && !isUrl(project.url)) add('work', `${name}: the live link should start with https://`)
    if (project.featured && !project.screens.desktop.src) add('work', `${name}: featured projects need a desktop screenshot.`)
  })
  if (!content.work.projects.some(project => project.featured)) add('work', 'Mark at least one project as featured.')

  content.experience.items.forEach(item => {
    if (!item.org.trim()) add('experience', 'One of your roles has no company name.')
    if (item.url && !isUrl(item.url)) add('experience', `${item.org}: the company link should start with https://`)
  })

  content.writing.articles.forEach(article => {
    if (!article.title.trim()) add('writing', 'One of your articles has no title.')
    if (!isUrl(article.url)) add('writing', `${article.title || 'An article'}: the link should start with https://`)
  })

  return problems
}
