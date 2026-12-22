/** Immutable get/set by path, for editing nested content without mutating the draft. */

export type Path = (string | number)[]

export function getIn(value: unknown, path: Path): unknown {
  let current: unknown = value
  for (const key of path) {
    if (current == null) return undefined
    current = (current as Record<string | number, unknown>)[key]
  }
  return current
}

export function setIn<T>(value: T, path: Path, next: unknown): T {
  if (path.length === 0) return next as T
  const [key, ...rest] = path
  const source = (value ?? (typeof key === 'number' ? [] : {})) as Record<string | number, unknown>
  const child = setIn(source[key], rest, next)

  if (Array.isArray(source)) {
    const copy = source.slice()
    copy[key as number] = child
    return copy as T
  }

  return { ...source, [key]: child } as T
}

export const splitPath = (key: string): Path => key.split('.').filter(Boolean)

/** Moves an item within an array, returning a new array */
export function move<T>(items: T[], from: number, to: number): T[] {
  if (to < 0 || to >= items.length) return items
  const copy = items.slice()
  const [item] = copy.splice(from, 1)
  copy.splice(to, 0, item)
  return copy
}
