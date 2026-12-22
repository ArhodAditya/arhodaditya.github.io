import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ExternalLinkIcon, MonitorIcon, RotateCwIcon, SmartphoneIcon } from 'lucide-react'
import type { SiteContent } from '@/content'
import { cn } from '@/lib/utils'

const DEVICES = {
  desktop: { width: 1440, height: 900, label: 'Desktop' },
  phone: { width: 390, height: 844, label: 'Phone' },
} as const

type Device = keyof typeof DEVICES

/**
 * The live preview: the real site in a frame, scaled to fit, with the draft posted into it as you type. Opening a
 * section scrolls the preview to it.
 */
export function Preview({
  content,
  assets,
  anchor,
  liveUrl,
}: {
  content: SiteContent
  assets: Record<string, string>
  anchor: string
  liveUrl: string
}) {
  const frame = useRef<HTMLIFrameElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [device, setDevice] = useState<Device>('desktop')
  const [ready, setReady] = useState(false)
  const [scale, setScale] = useState(0.5)
  const [reloadKey, setReloadKey] = useState(0)
  const latest = useRef({ content, assets })
  useEffect(() => {
    latest.current = { content, assets }
  }, [content, assets])

  const size = DEVICES[device]
  // The editor lives at <site>/admin/, so the site itself is one folder up
  const src = new URL('../?preview=1', window.location.href).href

  // Fit the device into the panel
  useLayoutEffect(() => {
    const element = stage.current
    if (!element) return
    const fit = () => {
      const { width, height } = element.getBoundingClientRect()
      setScale(Math.min((width - 32) / size.width, (height - 32) / size.height, 1))
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(element)
    return () => observer.disconnect()
  }, [size.width, size.height])

  // The page tells us when it is listening; then send the draft
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return
      if ((event.data as { type?: string })?.type === 'portfolio:ready') {
        setReady(true)
        frame.current?.contentWindow?.postMessage({ type: 'portfolio:content', ...latest.current }, window.location.origin)
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  // Send each change, lightly debounced so typing stays smooth
  useEffect(() => {
    if (!ready) return
    const timer = window.setTimeout(() => {
      frame.current?.contentWindow?.postMessage({ type: 'portfolio:content', content, assets }, window.location.origin)
    }, 120)
    return () => window.clearTimeout(timer)
  }, [content, assets, ready])

  useEffect(() => {
    if (!ready) return
    frame.current?.contentWindow?.postMessage({ type: 'portfolio:scroll', anchor }, window.location.origin)
  }, [anchor, ready])

  return (
    <div className='flex h-full flex-col bg-sheet'>
      <div className='flex items-center gap-2 border-b border-ink/10 px-3 py-2'>
        <span className='mr-auto flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-ash uppercase'>
          <span className={cn('size-2 rounded-full', ready ? 'bg-[#22a06b]' : 'bg-ink/25')} />
          Live preview
        </span>
        <div className='flex rounded-full border border-ink/15 bg-paper-hi p-0.5'>
          {(Object.keys(DEVICES) as Device[]).map(key => {
            const Icon = key === 'desktop' ? MonitorIcon : SmartphoneIcon
            return (
              <button
                key={key}
                type='button'
                aria-pressed={device === key}
                onClick={() => setDevice(key)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold transition-colors',
                  device === key ? 'bg-ink text-paper-hi' : 'text-ash hover:text-ink',
                )}
              >
                <Icon className='size-3.5' /> {DEVICES[key].label}
              </button>
            )
          })}
        </div>
        <button
          type='button'
          title='Reload preview'
          aria-label='Reload preview'
          onClick={() => {
            setReady(false)
            setReloadKey(current => current + 1)
          }}
          className='grid size-8 place-items-center rounded-full text-ash hover:bg-ink/5 hover:text-ink'
        >
          <RotateCwIcon className='size-4' />
        </button>
        <a
          href={liveUrl}
          target='_blank'
          rel='noreferrer'
          title='Open the live site'
          aria-label='Open the live site'
          className='grid size-8 place-items-center rounded-full text-ash hover:bg-ink/5 hover:text-ink'
        >
          <ExternalLinkIcon className='size-4' />
        </a>
      </div>
      <div ref={stage} className='relative min-h-0 flex-1 overflow-hidden'>
        <div
          className='absolute top-4 left-1/2 origin-top overflow-hidden rounded-[10px] border border-ink/15 bg-paper shadow-[0_30px_60px_-30px_rgb(23_20_18/0.45)]'
          style={{ width: size.width, height: size.height, transform: `translateX(-50%) scale(${scale})` }}
        >
          <iframe key={`${device}-${reloadKey}`} ref={frame} src={src} title='Preview of your portfolio' className='size-full border-0' />
        </div>
      </div>
    </div>
  )
}
