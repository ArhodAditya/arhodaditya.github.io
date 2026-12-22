import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { DEFAULT_CONTENT, type SiteContent } from '@/content'
import { ContentProvider } from '@/content/context'
import { setAssetOverrides } from '@/lib/asset'

/**
 * The editor at /admin/ shows this page in a frame with ?preview and posts its draft here as you type, so the
 * preview is the real site, not a mock-up. Messages are only taken from the same origin and only from the parent.
 */
const isPreview = new URLSearchParams(window.location.search).has('preview') && window.parent !== window

function Root() {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT)

  useEffect(() => {
    if (!isPreview) return

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== window.parent) return
      const data = event.data as { type?: string; content?: SiteContent; assets?: Record<string, string>; anchor?: string }

      if (data?.type === 'portfolio:content' && data.content) {
        setAssetOverrides(data.assets ?? {})
        setContent(data.content)
      }

      if (data?.type === 'portfolio:scroll' && data.anchor) {
        // Scroll this page only: scrollIntoView would also scroll the editor around the frame
        const target = document.getElementById(data.anchor)
        const top = target ? target.getBoundingClientRect().top + window.scrollY : 0
        window.scrollTo({ top, behavior: 'smooth' })
      }
    }

    window.addEventListener('message', onMessage)
    window.parent.postMessage({ type: 'portfolio:ready' }, window.location.origin)

    return () => window.removeEventListener('message', onMessage)
  }, [])

  return (
    <ContentProvider value={content}>
      <App />
    </ContentProvider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
