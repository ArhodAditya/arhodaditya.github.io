import type { ReactNode } from 'react'

/** Keeps a short phrase on one line, e.g. "e-commerce" or "2026–27" */
export function Nowrap({ children }: { children: ReactNode }) {
  return <span className='whitespace-nowrap'>{children}</span>
}
