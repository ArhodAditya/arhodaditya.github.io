import { useEffect, useState } from 'react'
import { SITE } from '@/content/site'
import { cn } from '@/lib/utils'

const format = (() => {
  try {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: SITE.timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    })

    return (date: Date) => formatter.format(date)
  } catch {
    return null
  }
})()

/** The time in Chattogram (GMT+6), ticking once a second. */
export function LiveClock({ className }: { className?: string }) {
  const [now, setNow] = useState(() => format?.(new Date()) ?? '--:--:--')

  useEffect(() => {
    if (!format) return

    const timer = window.setInterval(() => setNow(format(new Date())), 1000)

    return () => window.clearInterval(timer)
  }, [])

  return <span className={cn('tabular-nums', className)}>{now}</span>
}
