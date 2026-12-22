import { createContext, useContext, type ReactNode } from 'react'
import { DEFAULT_CONTENT, type SiteContent } from '@/content'

const ContentContext = createContext<SiteContent>(DEFAULT_CONTENT)

export function ContentProvider({ value, children }: { value: SiteContent; children: ReactNode }) {
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

/** Every component reads its words from here, so the editor's preview can show a draft without a rebuild. */
export const useContent = () => useContext(ContentContext)
