import { Fragment, type ReactNode } from 'react'

/**
 * A tiny, safe Markdown subset for the copy in content.json: **bold**, *italic*, `code` and [text](https://…).
 * Nothing is injected as HTML, so whatever is typed in the editor can only ever render as text and these tags.
 */

const TOKEN = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g
const SAFE_URL = /^(https?:\/\/|mailto:|#|\/)/i

/** Keeps hyphenated words such as e-commerce or 2026–27 on one line */
function plain(text: string, key: string): ReactNode {
  const parts = text.split(/(\S+[-–]\S+)/g)

  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <span key={`${key}-${index}`} className='whitespace-nowrap'>
        {part}
      </span>
    ) : (
      <Fragment key={`${key}-${index}`}>{part}</Fragment>
    ),
  )
}

export function parseRich(text: string): ReactNode[] {
  if (!text) return []

  return text.split(TOKEN).map((part, index) => {
    const key = `r${index}`

    if (index % 2 === 0) return plain(part, key)
    if (part.startsWith('**')) return <strong key={key}>{plain(part.slice(2, -2), key)}</strong>
    if (part.startsWith('`')) return <code key={key}>{part.slice(1, -1)}</code>

    if (part.startsWith('[')) {
      const match = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part)
      if (!match) return part
      const [, label, href] = match
      if (!SAFE_URL.test(href)) return label
      const external = /^https?:/i.test(href)

      return (
        <a
          key={key}
          href={href}
          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
          className='underline decoration-vermilion decoration-2 underline-offset-4 transition-colors hover:text-vermilion'
        >
          {label}
          {external && <span className='sr-only'> (opens in a new tab)</span>}
        </a>
      )
    }

    return <em key={key}>{plain(part.slice(1, -1), key)}</em>
  })
}

/** Renders a rich string as inline content */
export function Rich({ text }: { text: string }) {
  return <>{parseRich(text)}</>
}

/** The same string with the markup removed, for meta tags and accessible names */
export function stripRich(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
}
