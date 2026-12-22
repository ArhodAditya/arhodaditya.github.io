import { ArrowUpIcon } from 'lucide-react'
import { useContent } from '@/content/context'

const YEAR = new Date().getFullYear()

export function SiteFooter() {
  const { profile } = useContent()

  return (
    <footer className='bg-ink text-paper'>
      <div className='page-wrap'>
        <div className='flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-paper/15 py-8 text-sm text-paper/60'>
          <p>
            © {YEAR} {profile.name} · {profile.location}
          </p>
          <a
            href='#top'
            className='group/top inline-flex items-center gap-2 font-medium text-paper transition-colors hover:text-vermilion'
          >
            Back to top
            <ArrowUpIcon
              aria-hidden
              className='size-4 transition-transform duration-500 ease-ink group-hover/top:-translate-y-0.5'
              strokeWidth={2}
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
