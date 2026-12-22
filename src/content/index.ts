import raw from './content.json'
import type { SiteContent } from './types'

export type * from './types'

/** The content the site was built with. In the editor's live preview it is swapped for the draft. */
export const DEFAULT_CONTENT = raw as SiteContent
