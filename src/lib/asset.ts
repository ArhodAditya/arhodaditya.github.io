/**
 * Paths in content.json are written from the site root ("/maeir-desktop.jpg"). This resolves them against the
 * build's base, and in the editor's preview it swaps in images that were just picked but not yet published.
 */
const overrides = new Map<string, string>()

export function setAssetOverrides(entries: Record<string, string>) {
  overrides.clear()
  for (const [path, url] of Object.entries(entries)) overrides.set(path, url)
}

export function asset(path: string | undefined | null): string {
  if (!path) return ''
  const override = overrides.get(path)
  if (override) return override
  if (/^(https?:|data:|blob:|mailto:|#)/.test(path)) return path
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  return `${base}/${path.replace(/^\//, '')}`
}
