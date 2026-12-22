import { useEffect, useMemo, useState } from 'react'
import { useContent } from '@/content/context'
import { cn } from '@/lib/utils'

function makeFormat(timeZone: string) {
  try {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    })

    return (date: Date) => formatter.format(date)
  } catch {
    return null
  }
}

/** The time where Aditya is (Chattogram, GMT+6 by default), ticking once a second. */
export function LiveClock({ className }: { className?: string }) {
  const { timeZone } = useContent().profile
  const format = useMemo(() => makeFormat(timeZone), [timeZone])
  const [now, setNow] = useState(() => format?.(new Date()) ?? '--:--:--')

  useEffect(() => {
    if (!format) return

    const timer = window.setInterval(() => setNow(format(new Date())), 1000)

    return () => window.clearInterval(timer)
  }, [format])

  return <span className={cn('tabular-nums', className)}>{now}</span>
}
