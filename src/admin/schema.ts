/**
 * The editor's forms, described as data: each section edits one part of content.json, and each field says how it
 * should be edited. Adding a field to the site means adding it to content.json, types.ts and one line here.
 */
import type { LucideIcon } from 'lucide-react'
import {
  BriefcaseBusinessIcon,
  FolderKanbanIcon,
  GraduationCapIcon,
  LayoutTemplateIcon,
  MailIcon,
  NewspaperIcon,
  SearchIcon,
  SparklesIcon,
  UserRoundIcon,
  WrenchIcon,
  ZapIcon,
} from 'lucide-react'

interface Base {
  key: string
  label: string
  help?: string
  placeholder?: string
  required?: boolean
  /** Character count shown under the field, with a soft limit */
  maxLength?: number
}

export type Field =
  | (Base & { kind: 'text' | 'url' | 'email' | 'date' | 'color' })
  | (Base & { kind: 'textarea' | 'rich'; rows?: number })
  | (Base & { kind: 'number' })
  | (Base & { kind: 'toggle' })
  | (Base & { kind: 'select'; options: { value: string; label: string }[] })
  | (Base & { kind: 'image'; withAlt?: boolean; nullable?: boolean; maxWidth?: number })
  | (Base & { kind: 'file'; accept: string; folder: string })
  | (Base & { kind: 'strings'; multiline?: boolean; rich?: boolean; addLabel?: string })
  | (Base & { kind: 'group'; fields: Field[]; collapsed?: boolean })
  | (Base & {
      kind: 'list'
      fields: Field[]
      itemLabel: (item: Record<string, unknown>, index: number) => string
      newItem: () => Record<string, unknown>
      addLabel: string
      collapsed?: boolean
    })

export interface Section {
  id: string
  label: string
  icon: LucideIcon
  /** Where the preview scrolls to when the section is opened */
  anchor: string
  /** The part of content.json this section edits */
  root: string
  intro: string
  fields: Field[]
}

const RICH_HELP = 'Use **bold**, *italic*, `code` or [link text](https://…).'

const text = (key: string, label: string, extra: Partial<Base> = {}): Field => ({ kind: 'text', key, label, ...extra })
const area = (key: string, label: string, extra: Partial<Base> & { rows?: number } = {}): Field => ({
  kind: 'textarea',
  key,
  label,
  rows: 3,
  ...extra,
})
const rich = (key: string, label: string, extra: Partial<Base> & { rows?: number } = {}): Field => ({
  kind: 'rich',
  key,
  label,
  rows: 4,
  help: RICH_HELP,
  ...extra,
})
const url = (key: string, label: string, extra: Partial<Base> = {}): Field => ({ kind: 'url', key, label, ...extra })
const strings = (key: string, label: string, extra: Partial<Base> & { multiline?: boolean; rich?: boolean; addLabel?: string } = {}): Field => ({
  kind: 'strings',
  key,
  label,
  ...extra,
})
const toggle = (key: string, label: string, help?: string): Field => ({ kind: 'toggle', key, label, help })

const str = (value: unknown, fallback: string) => (typeof value === 'string' && value.trim() ? value : fallback)

const SOCIAL_OPTIONS = [
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'github', label: 'GitHub' },
  { value: 'x', label: 'X (Twitter)' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'facebook', label: 'Facebook' },
]

export const SECTIONS: Section[] = [
  {
    id: 'profile',
    label: 'Profile & links',
    icon: UserRoundIcon,
    anchor: 'contact',
    root: 'profile',
    intro: 'Your name, how people reach you and your social links. These appear in the hero, About and Contact.',
    fields: [
      text('name', 'Full name', { required: true }),
      text('firstName', 'First name', { help: 'Shown huge in the hero, in orange.', required: true }),
      text('lastName', 'Last name', { help: 'Shown huge in the hero, in black.', required: true }),
      strings('roles', 'Roles', { help: 'Listed in About, e.g. Full-Stack Developer.', addLabel: 'Add role' }),
      area('availability', 'Availability line', { rows: 2, help: 'The line with the live dot in About.' }),
      { kind: 'email', key: 'email', label: 'Email', required: true },
      { kind: 'file', key: 'resume', label: 'CV (PDF)', accept: 'application/pdf', folder: 'files', help: 'Upload a new PDF to replace the CV everyone downloads.' },
      text('location', 'Location'),
      text('timeZone', 'Time zone', { help: 'For the live clock, e.g. Asia/Dhaka.' }),
      text('timeZoneLabel', 'Time zone label', { help: 'Shown next to the clock, e.g. GMT+6.' }),
      url('url', 'Site address', { help: 'Used for search engines and link previews.' }),
      {
        kind: 'list',
        key: 'socials',
        label: 'Social links',
        addLabel: 'Add link',
        itemLabel: item => `${str(item.label, 'Link')} · ${str(item.handle, '')}`,
        newItem: () => ({ id: 'linkedin', label: 'LinkedIn', short: 'LinkedIn', handle: '', href: 'https://', inHero: true }),
        fields: [
          { kind: 'select', key: 'id', label: 'Network', options: SOCIAL_OPTIONS },
          url('href', 'Link', { required: true }),
          text('handle', 'Handle', { placeholder: '@you' }),
          text('label', 'Label', { help: 'Shown in the Contact tiles.' }),
          text('short', 'Short label', { help: 'Shown in the hero’s row of links.' }),
          toggle('inHero', 'Show in the hero'),
        ],
      },
    ],
  },
  {
    id: 'hero',
    label: 'Hero',
    icon: SparklesIcon,
    anchor: 'top',
    root: 'hero',
    intro: 'The first screen visitors see. Keep it short: who you are, what you do, and one clear next step.',
    fields: [
      {
        kind: 'group',
        key: 'status',
        label: 'Status in the navbar',
        fields: [text('label', 'Label', { placeholder: 'Available' }), text('detail', 'Detail', { placeholder: 'Freelance & remote' })],
      },
      {
        kind: 'group',
        key: 'cta',
        label: 'Main button',
        fields: [text('label', 'Label', { placeholder: 'Let’s talk', maxLength: 16 }), text('href', 'Goes to', { help: '#contact scrolls to Contact. A full link opens that page.' })],
      },
      strings('roles', 'Roles beside your name', { help: 'Three short ones fit best.', addLabel: 'Add role' }),
      strings('headline', 'Headline', { help: 'Each line is one line on screen. Three lines of similar length look best.', addLabel: 'Add line' }),
      area('description', 'Description', { rows: 3, maxLength: 140 }),
      { kind: 'image', key: 'portrait', label: 'Portrait', withAlt: true, maxWidth: 1200, help: 'A cut-out on a transparent background (PNG or WebP), cropped at the waist.' },
      {
        kind: 'group',
        key: 'brief',
        label: 'The “Short version” card',
        help: 'The card beside your portrait. It types itself out like a letter, then seals into an envelope. Answer what a hiring manager asks first: what you do now, what you’ve shipped, where you’ve been and what you build with.',
        fields: [
          text('eyebrow', 'Heading', { placeholder: 'The short version' }),
          {
            kind: 'group',
            key: 'badge',
            label: 'Stamp',
            fields: [
              text('value', 'Big figure', { help: '{projects} shows how many projects you list. Leave empty to hide the stamp.', maxLength: 6 }),
              text('label', 'Label under it', { placeholder: 'Products live', maxLength: 18 }),
            ],
          },
          {
            kind: 'list',
            key: 'facts',
            label: 'Facts, in order',
            help: 'Four fit best. Keep each fact to one short line.',
            addLabel: 'Add fact',
            collapsed: false,
            itemLabel: (item, index) => `${index + 1}. ${str(item.label, 'Fact')}: ${str(item.value, '').slice(0, 48)}`,
            newItem: () => ({ label: '', value: '', href: '' }),
            fields: [
              text('label', 'Label', { placeholder: 'Now', maxLength: 10 }),
              text('value', 'Fact', { maxLength: 60 }),
              text('href', 'Links to (optional)', { help: '#work, #experience or #about scroll to that section. A full link opens that page.' }),
            ],
          },
          text('footer', 'Line at the bottom', { help: '{clock} shows your live local time.' }),
          {
            kind: 'group',
            key: 'link',
            label: 'Link at the bottom',
            fields: [text('label', 'Label', { placeholder: 'Download CV', maxLength: 20 }), text('href', 'Goes to', { help: 'Your CV file, a section like #contact, or a full link. Leave the label empty to hide it.' })],
          },
          text('sealing', 'Caption on the envelope', { help: 'After the facts are typed and read, the card is sealed in an envelope with this caption and today’s date.', placeholder: 'Signed, sealed, sent', maxLength: 28 }),
          text('postmark', 'Word on the postmark', { placeholder: 'Chattogram', maxLength: 12 }),
        ],
      },
    ],
  },
  {
    id: 'services',
    label: 'What I do',
    icon: ZapIcon,
    anchor: 'services',
    root: 'services',
    intro: 'The ways a client can hire you. Point each one at the work that proves it.',
    fields: [
      text('title', 'Title'),
      text('accent', 'Title word in orange'),
      text('readout', 'Small readout on the right'),
      area('intro', 'Intro', { rows: 3 }),
      {
        kind: 'list',
        key: 'items',
        label: 'Services',
        addLabel: 'Add service',
        itemLabel: item => str(item.title, 'Service'),
        newItem: () => ({ title: 'New service', body: '', points: [], proof: [] }),
        fields: [
          text('title', 'Title', { required: true }),
          rich('body', 'Description', { rows: 3 }),
          strings('points', 'Bullet points', { addLabel: 'Add point' }),
          {
            kind: 'list',
            key: 'proof',
            label: 'Proof links',
            addLabel: 'Add proof link',
            itemLabel: item => str(item.label, 'Link'),
            newItem: () => ({ label: '', href: '#work' }),
            fields: [text('label', 'Label'), text('href', 'Goes to', { help: 'A project id like #bidxi, or a full link.' })],
          },
        ],
      },
    ],
  },
  {
    id: 'work',
    label: 'Projects',
    icon: FolderKanbanIcon,
    anchor: 'work',
    root: 'work',
    intro: 'Your case studies. Featured projects get a full spread; the rest sit under “More work”. Drag order with the arrows.',
    fields: [
      text('title', 'Section title'),
      text('accent', 'Title word in orange'),
      text('moreTitle', 'Heading for the smaller projects'),
      {
        kind: 'list',
        key: 'projects',
        label: 'Projects',
        addLabel: 'Add project',
        itemLabel: item => `${str(item.name, 'Untitled')}${item.featured ? '' : ' · more work'}`,
        newItem: () => ({
          id: `project-${Date.now().toString(36)}`,
          featured: true,
          inHero: false,
          kicker: 'Web App',
          name: 'New project',
          status: 'Live',
          context: '',
          overview: '',
          summary: '',
          facts: [{ term: 'Role', detail: '' }],
          stack: [],
          domain: '',
          url: '',
          sourceUrl: '',
          screens: { desktop: { src: '', alt: '' }, mobile: { src: '', alt: '' } },
          brandMark: null,
          featuresTitle: 'What I built',
          features: [],
          book: { coverLines: ['New'], chapter: '', art: 'sunrise', cover: '#efe9df', type: '#171412', spine: '#ff4829', chapterTitle: '' },
        }),
        fields: [
          text('name', 'Name', { required: true }),
          text('id', 'Link id', { required: true, help: 'Short, lowercase, no spaces, e.g. bidxi. Used for links like #bidxi.' }),
          toggle('featured', 'Featured', 'Full spread with screenshots. Off puts it under “More work”.'),
          toggle('inHero', 'Show as a book in the hero'),
          text('kicker', 'Type of project', { placeholder: 'E-Commerce Platform' }),
          text('status', 'Status', { placeholder: 'Live · Production' }),
          text('context', 'Context tag', { placeholder: 'Solo build · Client work' }),
          rich('overview', 'Overview'),
          area('summary', 'One-line summary', { rows: 2, maxLength: 120, help: 'Used in the hero book.' }),
          {
            kind: 'list',
            key: 'facts',
            label: 'Facts',
            addLabel: 'Add fact',
            collapsed: false,
            itemLabel: item => `${str(item.term, 'Fact')}: ${str(item.detail, '')}`,
            newItem: () => ({ term: '', detail: '' }),
            fields: [text('term', 'Label', { placeholder: 'Role' }), text('detail', 'Detail')],
          },
          strings('stack', 'Tech stack', { addLabel: 'Add technology' }),
          text('domain', 'Domain shown', { placeholder: 'example.com' }),
          url('url', 'Live link'),
          url('sourceUrl', 'Source code link', { help: 'Optional.' }),
          {
            kind: 'group',
            key: 'screens',
            label: 'Screenshots',
            fields: [
              { kind: 'image', key: 'desktop', label: 'Desktop (about 1200 × 750)', withAlt: true, maxWidth: 1600 },
              { kind: 'image', key: 'mobile', label: 'Phone (about 440 × 952)', withAlt: true, maxWidth: 900 },
            ],
          },
          { kind: 'image', key: 'brandMark', label: 'Logo laid on the screenshots', withAlt: true, nullable: true, maxWidth: 600, help: 'Optional.' },
          text('featuresTitle', 'Features heading'),
          {
            kind: 'list',
            key: 'features',
            label: 'Features',
            addLabel: 'Add feature',
            itemLabel: item => str(item.title, 'Feature'),
            newItem: () => ({ title: '', body: '' }),
            fields: [text('title', 'Title'), rich('body', 'Description', { rows: 3 })],
          },
          {
            kind: 'group',
            key: 'book',
            label: 'Hero book cover',
            collapsed: true,
            fields: [
              strings('coverLines', 'Cover title lines', { addLabel: 'Add line' }),
              text('chapter', 'First-page label', { placeholder: 'E-commerce' }),
              text('chapterTitle', 'First-page title'),
              {
                kind: 'select',
                key: 'art',
                label: 'Cover drawing',
                options: [
                  { value: 'sunrise', label: 'Sunrise' },
                  { value: 'lamp', label: 'Desk lamp' },
                  { value: 'path', label: 'Winding path' },
                  { value: 'days', label: 'Calendar' },
                ],
              },
              { kind: 'color', key: 'cover', label: 'Cover colour' },
              { kind: 'color', key: 'spine', label: 'Spine colour' },
              { kind: 'color', key: 'type', label: 'Title colour' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'experience',
    label: 'Experience',
    icon: BriefcaseBusinessIcon,
    anchor: 'experience',
    root: 'experience',
    intro: 'Jobs and ventures, newest first. Leave dates empty to hide them.',
    fields: [
      text('title', 'Section title'),
      text('accent', 'Title word in orange', { help: 'Optional.' }),
      text('readout', 'Small readout on the right'),
      {
        kind: 'list',
        key: 'items',
        label: 'Roles',
        addLabel: 'Add role',
        itemLabel: item => `${str(item.org, 'Company')} · ${str(item.role, '')}`,
        newItem: () => ({ org: '', orgNote: '', url: '', role: '', period: '', type: '', points: [], tags: [] }),
        fields: [
          text('org', 'Company or venture', { required: true }),
          text('role', 'Your role'),
          text('orgNote', 'What the company is', { placeholder: 'UK-registered marketing analytics startup' }),
          url('url', 'Company link'),
          text('period', 'Dates', { placeholder: 'Dec 2026 – Present' }),
          text('type', 'Type', { placeholder: 'Part-time · Remote' }),
          strings('points', 'What you did', { multiline: true, rich: true, addLabel: 'Add point', help: RICH_HELP }),
          strings('tags', 'Skills used', { addLabel: 'Add skill' }),
        ],
      },
    ],
  },
  {
    id: 'about',
    label: 'About & skills',
    icon: WrenchIcon,
    anchor: 'about',
    root: 'about',
    intro: 'Your short bio, the “At a glance” card and your skills.',
    fields: [
      text('title', 'Section title'),
      text('accent', 'Title word in orange'),
      text('readout', 'Small readout on the right'),
      rich('bio', 'Bio', { rows: 6 }),
      {
        kind: 'list',
        key: 'glance',
        label: 'At a glance',
        addLabel: 'Add row',
        collapsed: false,
        itemLabel: item => `${str(item.term, 'Row')}: ${str(item.detail, '')}`,
        newItem: () => ({ term: '', detail: '' }),
        fields: [text('term', 'Label'), text('detail', 'Detail', { help: 'Type {clock} to show your live local time.' })],
      },
      text('skillsTitle', 'Skills heading'),
      {
        kind: 'list',
        key: 'skills',
        label: 'Skill groups',
        addLabel: 'Add group',
        itemLabel: item => str(item.title, 'Group'),
        newItem: () => ({ icon: 'cpu', title: '', items: [] }),
        fields: [
          text('title', 'Group name'),
          {
            kind: 'select',
            key: 'icon',
            label: 'Icon',
            options: [
              { value: 'layout', label: 'Layout (frontend)' },
              { value: 'database', label: 'Database (backend)' },
              { value: 'megaphone', label: 'Megaphone (marketing)' },
              { value: 'cpu', label: 'Chip (foundations)' },
            ],
          },
          strings('items', 'Skills', { addLabel: 'Add skill' }),
        ],
      },
    ],
  },
  {
    id: 'education',
    label: 'Education',
    icon: GraduationCapIcon,
    anchor: 'education',
    root: 'education',
    intro: 'Your degree. Certifications only show when you add some.',
    fields: [
      text('title', 'Heading'),
      text('degree', 'Degree'),
      text('school', 'University'),
      text('status', 'Status', { placeholder: 'In progress' }),
      area('note', 'Note', { rows: 2 }),
      { kind: 'group', key: 'path', label: 'Transfer path', fields: [text('from', 'From'), text('to', 'To')] },
      strings('focus', 'Focus areas', { addLabel: 'Add area' }),
      {
        kind: 'list',
        key: 'certifications',
        label: 'Certifications',
        addLabel: 'Add certification',
        itemLabel: item => str(item.name, 'Certification'),
        newItem: () => ({ name: '', meta: '' }),
        fields: [text('name', 'Name'), text('meta', 'Issuer or level')],
      },
    ],
  },
  {
    id: 'writing',
    label: 'Writing',
    icon: NewspaperIcon,
    anchor: 'writing',
    root: 'writing',
    intro: 'Articles you’ve published. The section hides when the list is empty.',
    fields: [
      text('title', 'Section title'),
      text('accent', 'Title word in orange'),
      {
        kind: 'list',
        key: 'articles',
        label: 'Articles',
        addLabel: 'Add article',
        itemLabel: item => str(item.title, 'Article'),
        newItem: () => ({ kicker: '', source: '', title: '', url: '', published: new Date().toISOString().slice(0, 10), description: '', boardLabel: '' }),
        fields: [
          text('title', 'Title', { required: true }),
          url('url', 'Link', { required: true }),
          text('kicker', 'Category · Publication'),
          text('source', 'Source domain'),
          { kind: 'date', key: 'published', label: 'Published on' },
          area('description', 'Description', { rows: 3 }),
          text('boardLabel', 'Caption under the drawing'),
        ],
      },
    ],
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: MailIcon,
    anchor: 'contact',
    root: 'contact',
    intro: 'The closing call to action. Say what kind of work you want and how to reach you.',
    fields: [
      text('titleLead', 'Title'),
      text('titleAccent', 'Title ending in orange'),
      rich('sub', 'Text under the title'),
      text('cta', 'Button label'),
      text('emailSubject', 'Email subject line', { help: 'Pre-filled when someone clicks the button.' }),
      text('note', 'Small note'),
    ],
  },
  {
    id: 'ticker',
    label: 'Scrolling ticker',
    icon: LayoutTemplateIcon,
    anchor: 'services',
    root: '',
    intro: 'The words that scroll under the hero.',
    fields: [strings('ticker', 'Ticker words', { addLabel: 'Add word' })],
  },
  {
    id: 'seo',
    label: 'Search & sharing',
    icon: SearchIcon,
    anchor: 'top',
    root: 'seo',
    intro: 'How the site shows up on Google and when someone shares the link on LinkedIn, X or WhatsApp.',
    fields: [
      text('title', 'Page title', { maxLength: 60, required: true }),
      area('description', 'Description', { rows: 3, maxLength: 160, required: true }),
      text('jobTitle', 'Job title for search engines'),
      { kind: 'image', key: 'ogImage', label: 'Share picture (1200 × 630)', maxWidth: 1200, help: 'Shown in link previews.' },
      text('ogImageAlt', 'Share picture description'),
    ],
  },
]
