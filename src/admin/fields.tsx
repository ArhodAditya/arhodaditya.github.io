import { createContext, useContext, useId, useRef, useState, type ReactNode } from 'react'
import {
  ArrowDownIcon,
  ArrowUpIcon,
  BoldIcon,
  ChevronDownIcon,
  CodeIcon,
  CopyIcon,
  FileUpIcon,
  ImagePlusIcon,
  ItalicIcon,
  LinkIcon,
  PlusIcon,
  Trash2Icon,
  XIcon,
} from 'lucide-react'
import { parseRich } from '@/lib/rich'
import { cn } from '@/lib/utils'
import type { Field } from './schema'
import { getIn, move, setIn, splitPath } from './paths'

/* ------------------------------ Shared context ------------------------------ */

export interface PickedFile {
  sitePath: string
  width?: number
  height?: number
}

export interface EditorTools {
  /** Stores a picked file for the next publish and returns the path to save in content.json */
  pick: (file: File, folder: string, maxWidth?: number) => Promise<PickedFile>
  /** A URL to show an image at, including ones picked but not yet published */
  resolve: (path: string) => string
}

export const EditorToolsContext = createContext<EditorTools>({
  pick: async () => {
    throw new Error('No editor')
  },
  resolve: path => path,
})

/* ------------------------------ Building blocks ------------------------------ */

const inputClass =
  'w-full rounded-[10px] border border-ink/20 bg-paper-hi px-3.5 py-2.5 text-[15px] text-ink shadow-[inset_0_1px_0_rgb(23_20_18/0.03)] transition-[border-color,box-shadow] placeholder:text-ink/35 hover:border-ink/35 focus:border-ink focus:outline-none focus:ring-4 focus:ring-vermilion/15'

function Label({ htmlFor, label, required }: { htmlFor?: string; label: string; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className='mb-1.5 block text-[13px] font-semibold text-ink'>
      {label}
      {required && (
        <span aria-hidden className='ml-1 text-vermilion'>
          *
        </span>
      )}
    </label>
  )
}

function Help({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <p id={id} className='mt-1.5 text-[12.5px]/snug text-ash'>
      {children}
    </p>
  )
}

function Counter({ value, max }: { value: string; max: number }) {
  const over = value.length > max
  return (
    <span className={cn('font-mono text-[11px] tabular-nums', over ? 'font-semibold text-vermilion' : 'text-ash')}>
      {value.length}/{max}
    </span>
  )
}

function IconButton({
  label,
  onClick,
  children,
  disabled,
  tone = 'plain',
}: {
  label: string
  onClick: () => void
  children: ReactNode
  disabled?: boolean
  tone?: 'plain' | 'danger'
}) {
  return (
    <button
      type='button'
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={event => {
        event.stopPropagation()
        onClick()
      }}
      className={cn(
        'grid size-8 shrink-0 place-items-center rounded-full text-ash transition-colors disabled:pointer-events-none disabled:opacity-30',
        tone === 'danger' ? 'hover:bg-vermilion/10 hover:text-vermilion' : 'hover:bg-ink/[0.06] hover:text-ink',
      )}
    >
      {children}
    </button>
  )
}

/* ------------------------------ Rich text ------------------------------ */

function RichEditor({ id, value, onChange, rows = 4, describedBy }: { id: string; value: string; onChange: (value: string) => void; rows?: number; describedBy?: string }) {
  const ref = useRef<HTMLTextAreaElement>(null)
  const [showPreview, setShowPreview] = useState(false)

  const wrap = (before: string, after = before, fallback = 'text') => {
    const area = ref.current
    if (!area) return
    const { selectionStart: start, selectionEnd: end } = area
    const selected = value.slice(start, end) || fallback
    const next = `${value.slice(0, start)}${before}${selected}${after}${value.slice(end)}`
    onChange(next)
    requestAnimationFrame(() => {
      area.focus()
      area.setSelectionRange(start + before.length, start + before.length + selected.length)
    })
  }

  const link = () => {
    const href = window.prompt('Link address (https://…)', 'https://')
    if (!href) return
    wrap('[', `](${href})`, 'link text')
  }

  return (
    <div className='overflow-hidden rounded-[10px] border border-ink/20 bg-paper-hi transition-[border-color,box-shadow] focus-within:border-ink focus-within:ring-4 focus-within:ring-vermilion/15'>
      <div className='flex items-center gap-0.5 border-b border-ink/10 px-1.5 py-1'>
        <IconButton label='Bold' onClick={() => wrap('**')}>
          <BoldIcon className='size-4' />
        </IconButton>
        <IconButton label='Italic' onClick={() => wrap('*')}>
          <ItalicIcon className='size-4' />
        </IconButton>
        <IconButton label='Code' onClick={() => wrap('`')}>
          <CodeIcon className='size-4' />
        </IconButton>
        <IconButton label='Link' onClick={link}>
          <LinkIcon className='size-4' />
        </IconButton>
        <button
          type='button'
          onClick={() => setShowPreview(shown => !shown)}
          className='ml-auto rounded-full px-3 py-1 text-[12px] font-semibold text-ash transition-colors hover:bg-ink/[0.06] hover:text-ink'
        >
          {showPreview ? 'Edit' : 'Preview'}
        </button>
      </div>
      {showPreview ? (
        <div className='admin-rich min-h-[5rem] px-3.5 py-2.5 text-[15px]/relaxed text-ink'>{parseRich(value)}</div>
      ) : (
        <textarea
          ref={ref}
          id={id}
          rows={rows}
          value={value}
          aria-describedby={describedBy}
          onChange={event => onChange(event.target.value)}
          className='block w-full resize-y bg-transparent px-3.5 py-2.5 text-[15px]/relaxed text-ink focus:outline-none'
        />
      )}
    </div>
  )
}

/* ------------------------------ Lists of words ------------------------------ */

function StringsEditor({ field, value, onChange }: { field: Extract<Field, { kind: 'strings' }>; value: string[]; onChange: (value: string[]) => void }) {
  const [draft, setDraft] = useState('')
  const items = Array.isArray(value) ? value : []
  const id = useId()

  if (field.multiline) {
    return (
      <div className='space-y-2'>
        {items.map((item, index) => (
          <div key={index} className='flex items-start gap-1.5'>
            <span aria-hidden className='mt-3 w-5 shrink-0 text-right font-mono text-[11px] text-ash'>
              {index + 1}
            </span>
            <textarea
              rows={2}
              value={item}
              aria-label={`${field.label} ${index + 1}`}
              onChange={event => onChange(items.map((current, i) => (i === index ? event.target.value : current)))}
              className={cn(inputClass, 'resize-y')}
            />
            <div className='flex flex-col'>
              <IconButton label='Move up' disabled={index === 0} onClick={() => onChange(move(items, index, index - 1))}>
                <ArrowUpIcon className='size-3.5' />
              </IconButton>
              <IconButton label='Move down' disabled={index === items.length - 1} onClick={() => onChange(move(items, index, index + 1))}>
                <ArrowDownIcon className='size-3.5' />
              </IconButton>
              <IconButton label='Remove' tone='danger' onClick={() => onChange(items.filter((_, i) => i !== index))}>
                <Trash2Icon className='size-3.5' />
              </IconButton>
            </div>
          </div>
        ))}
        <button
          type='button'
          onClick={() => onChange([...items, ''])}
          className='ml-6 inline-flex items-center gap-1.5 rounded-full border border-dashed border-ink/30 px-3.5 py-1.5 text-[13px] font-semibold text-ink transition-colors hover:border-ink hover:bg-ink/[0.03]'
        >
          <PlusIcon className='size-3.5' /> {field.addLabel ?? 'Add'}
        </button>
      </div>
    )
  }

  const add = () => {
    const word = draft.trim()
    if (!word) return
    onChange([...items, word])
    setDraft('')
  }

  return (
    <div className='rounded-[10px] border border-ink/20 bg-paper-hi p-2 transition-[border-color,box-shadow] focus-within:border-ink focus-within:ring-4 focus-within:ring-vermilion/15'>
      {items.length > 0 && (
        <ul className='mb-1.5 flex flex-wrap gap-1.5'>
          {items.map((item, index) => (
            <li key={`${item}-${index}`} className='group/chip flex items-center gap-0.5 rounded-full bg-sheet py-0.5 pr-0.5 pl-1 text-[13.5px] text-ink'>
              <button
                type='button'
                aria-label={`Move ${item} earlier`}
                disabled={index === 0}
                onClick={() => onChange(move(items, index, index - 1))}
                className='grid size-5 place-items-center rounded-full text-ash opacity-0 transition group-hover/chip:opacity-100 hover:text-ink focus-visible:opacity-100 disabled:hidden'
              >
                <ArrowUpIcon className='size-3 -rotate-90' />
              </button>
              <input
                value={item}
                aria-label={`${field.label}: ${item}`}
                size={Math.max(item.length, 2)}
                onChange={event => onChange(items.map((current, i) => (i === index ? event.target.value : current)))}
                className='min-w-0 bg-transparent px-1 py-0.5 focus:outline-none'
              />
              <button
                type='button'
                aria-label={`Remove ${item}`}
                onClick={() => onChange(items.filter((_, i) => i !== index))}
                className='grid size-6 place-items-center rounded-full text-ash transition-colors hover:bg-vermilion/15 hover:text-vermilion'
              >
                <XIcon className='size-3.5' />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className='flex items-center gap-2'>
        <input
          id={id}
          value={draft}
          placeholder={field.placeholder ?? 'Type and press Enter'}
          onChange={event => setDraft(event.target.value)}
          onKeyDown={event => {
            if (event.key === 'Enter') {
              event.preventDefault()
              add()
            }
            if (event.key === 'Backspace' && !draft && items.length) onChange(items.slice(0, -1))
          }}
          className='min-w-0 flex-1 bg-transparent px-1.5 py-1 text-[15px] placeholder:text-ink/35 focus:outline-none'
        />
        <button
          type='button'
          onClick={add}
          disabled={!draft.trim()}
          className='inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1 text-[12.5px] font-semibold text-paper-hi transition-opacity disabled:opacity-25'
        >
          <PlusIcon className='size-3.5' /> {field.addLabel ?? 'Add'}
        </button>
      </div>
    </div>
  )
}

/* ------------------------------ Pictures and files ------------------------------ */

type ImageValue = { src: string; alt?: string; width?: number; height?: number } | string | null

function ImageEditor({ field, value, onChange }: { field: Extract<Field, { kind: 'image' }>; value: ImageValue; onChange: (value: ImageValue) => void }) {
  const tools = useContext(EditorToolsContext)
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const isObject = typeof value === 'object' && value !== null
  const src = typeof value === 'string' ? value : value?.src ?? ''
  const alt = isObject ? value.alt ?? '' : ''

  const choose = async (file: File | undefined) => {
    if (!file) return
    setError('')
    if (!file.type.startsWith('image/')) {
      setError('Pick an image file (JPG, PNG or WebP).')
      return
    }
    setBusy(true)
    try {
      const picked = await tools.pick(file, 'images', field.maxWidth)
      if (typeof value === 'string' || (!field.withAlt && !isObject && !field.nullable)) {
        onChange(picked.sitePath)
      } else {
        const base = isObject ? value : { src: '', alt: '' }
        const next: Record<string, unknown> = { ...base, src: picked.sitePath }
        if ('width' in base && picked.width) next.width = picked.width
        if ('height' in base && picked.height) next.height = picked.height
        onChange(next as ImageValue)
      }
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'That picture couldn’t be read.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className='rounded-[12px] border border-ink/15 bg-paper-hi p-3'>
      <div className='flex flex-wrap items-center gap-4 sm:flex-nowrap'>
        <button
          type='button'
          onClick={() => input.current?.click()}
          onDragOver={event => event.preventDefault()}
          onDrop={event => {
            event.preventDefault()
            void choose(event.dataTransfer.files[0])
          }}
          className='group/drop relative grid h-28 w-40 shrink-0 place-items-center overflow-hidden rounded-[8px] border border-dashed border-ink/25 bg-[repeating-conic-gradient(#efe9df_0%_25%,#fbf9f5_0%_50%)] bg-[length:16px_16px] transition-colors hover:border-ink'
          aria-label={src ? `Replace ${field.label}` : `Upload ${field.label}`}
        >
          {src ? (
            <img src={tools.resolve(src)} alt='' className='size-full object-contain' />
          ) : (
            <ImagePlusIcon className='size-6 text-ash' />
          )}
          <span className='absolute inset-x-0 bottom-0 bg-ink/80 py-1 text-[11px] font-semibold text-paper-hi opacity-0 transition-opacity group-hover/drop:opacity-100'>
            {busy ? 'Preparing…' : src ? 'Replace' : 'Upload'}
          </span>
        </button>
        <div className='min-w-0 flex-1 space-y-2'>
          <p className='truncate font-mono text-[11.5px] text-ash' title={src}>
            {src || 'No picture yet'}
          </p>
          <div className='flex flex-wrap gap-2'>
            <button
              type='button'
              onClick={() => input.current?.click()}
              className='inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[12.5px] font-semibold text-paper-hi hover:bg-ink/85'
            >
              <ImagePlusIcon className='size-3.5' /> {src ? 'Replace picture' : 'Upload picture'}
            </button>
            {field.nullable && src && (
              <button
                type='button'
                onClick={() => onChange(null)}
                className='inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-3.5 py-1.5 text-[12.5px] font-semibold text-ink hover:border-vermilion hover:text-vermilion'
              >
                <Trash2Icon className='size-3.5' /> Remove
              </button>
            )}
          </div>
          {field.withAlt && (isObject || field.nullable) && (
            <input
              value={alt}
              placeholder='Describe the picture for screen readers'
              aria-label={`${field.label}: description`}
              onChange={event => onChange({ ...(isObject ? value : { src: '' }), alt: event.target.value })}
              className={cn(inputClass, 'py-2 text-[13.5px]')}
            />
          )}
        </div>
      </div>
      {error && <p className='mt-2 text-[12.5px] font-semibold text-vermilion'>{error}</p>}
      <input
        ref={input}
        type='file'
        accept='image/png,image/jpeg,image/webp,image/avif,image/gif,image/svg+xml'
        hidden
        onChange={event => {
          void choose(event.target.files?.[0])
          event.target.value = ''
        }}
      />
    </div>
  )
}

function FileEditor({ field, value, onChange }: { field: Extract<Field, { kind: 'file' }>; value: string; onChange: (value: string) => void }) {
  const tools = useContext(EditorToolsContext)
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  return (
    <div className='flex flex-wrap items-center gap-3 rounded-[12px] border border-ink/15 bg-paper-hi p-3'>
      <FileUpIcon className='size-5 text-vermilion' />
      <a href={tools.resolve(value)} target='_blank' rel='noreferrer' className='min-w-0 flex-1 truncate font-mono text-[12px] text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-vermilion'>
        {decodeURIComponent(value || 'No file yet')}
      </a>
      <button
        type='button'
        disabled={busy}
        onClick={() => input.current?.click()}
        className='inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[12.5px] font-semibold text-paper-hi hover:bg-ink/85 disabled:opacity-50'
      >
        {busy ? 'Preparing…' : 'Upload new file'}
      </button>
      {error && <p className='w-full text-[12.5px] font-semibold text-vermilion'>{error}</p>}
      <input
        ref={input}
        type='file'
        accept={field.accept}
        hidden
        onChange={async event => {
          const file = event.target.files?.[0]
          event.target.value = ''
          if (!file) return
          setError('')
          setBusy(true)
          try {
            const picked = await tools.pick(file, field.folder)
            onChange(picked.sitePath)
          } catch (failure) {
            setError(failure instanceof Error ? failure.message : 'That file couldn’t be read.')
          } finally {
            setBusy(false)
          }
        }}
      />
    </div>
  )
}

/* ------------------------------ Lists of items ------------------------------ */

function ListEditor({ field, value, onChange, depth }: { field: Extract<Field, { kind: 'list' }>; value: Record<string, unknown>[]; onChange: (value: unknown) => void; depth: number }) {
  const items = Array.isArray(value) ? value : []
  const [open, setOpen] = useState<Set<number>>(() => (field.collapsed === false ? new Set(items.map((_, i) => i)) : new Set()))

  const toggle = (index: number) =>
    setOpen(current => {
      const next = new Set(current)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })

  const reorder = (from: number, to: number) => {
    onChange(move(items, from, to))
    setOpen(current => {
      const next = new Set<number>()
      current.forEach(i => next.add(i === from ? to : i === to ? from : i))
      return next
    })
  }

  return (
    <div className='space-y-2'>
      {items.map((item, index) => {
        const isOpen = open.has(index)
        return (
          <div key={index} className={cn('overflow-hidden rounded-[12px] border bg-paper-hi transition-colors', isOpen ? 'border-ink/30' : 'border-ink/15')}>
            <div className='flex items-center gap-1 pr-1.5'>
              <button
                type='button'
                aria-expanded={isOpen}
                onClick={() => toggle(index)}
                className='flex min-w-0 flex-1 items-center gap-2.5 px-3.5 py-3 text-left'
              >
                <ChevronDownIcon className={cn('size-4 shrink-0 text-ash transition-transform', !isOpen && '-rotate-90')} />
                <span className='truncate text-[14.5px] font-semibold text-ink'>{field.itemLabel(item, index)}</span>
              </button>
              <IconButton label='Move up' disabled={index === 0} onClick={() => reorder(index, index - 1)}>
                <ArrowUpIcon className='size-4' />
              </IconButton>
              <IconButton label='Move down' disabled={index === items.length - 1} onClick={() => reorder(index, index + 1)}>
                <ArrowDownIcon className='size-4' />
              </IconButton>
              <IconButton
                label='Duplicate'
                onClick={() => {
                  const copy = structuredClone(item)
                  if (typeof copy.id === 'string') copy.id = `${copy.id}-copy`
                  onChange([...items.slice(0, index + 1), copy, ...items.slice(index + 1)])
                }}
              >
                <CopyIcon className='size-4' />
              </IconButton>
              <IconButton
                label='Delete'
                tone='danger'
                onClick={() => {
                  if (window.confirm(`Delete “${field.itemLabel(item, index)}”? You can still undo before publishing.`)) {
                    onChange(items.filter((_, i) => i !== index))
                  }
                }}
              >
                <Trash2Icon className='size-4' />
              </IconButton>
            </div>
            {isOpen && (
              <div className='space-y-5 border-t border-ink/10 px-4 pt-4 pb-5'>
                {field.fields.map(child => (
                  <FieldEditor
                    key={child.key}
                    field={child}
                    root={item}
                    depth={depth + 1}
                    onRootChange={next => onChange(items.map((current, i) => (i === index ? next : current)))}
                  />
                ))}
              </div>
            )}
          </div>
        )
      })}
      <button
        type='button'
        onClick={() => {
          onChange([...items, field.newItem()])
          setOpen(current => new Set(current).add(items.length))
        }}
        className='inline-flex items-center gap-1.5 rounded-full border border-dashed border-ink/30 px-4 py-2 text-[13px] font-semibold text-ink transition-colors hover:border-ink hover:bg-ink/[0.03]'
      >
        <PlusIcon className='size-4' /> {field.addLabel}
      </button>
    </div>
  )
}

/* ------------------------------ One field ------------------------------ */

/**
 * Renders one field of the schema. `root` is the object the field's key is read from; changes come back as a new
 * copy of that object through onRootChange, so every edit is immutable all the way up to the draft.
 */
export function FieldEditor({
  field,
  root,
  onRootChange,
  depth = 0,
}: {
  field: Field
  root: unknown
  onRootChange: (next: Record<string, unknown>) => void
  depth?: number
}) {
  const id = useId()
  const helpId = `${id}-help`
  const path = splitPath(field.key)
  const value = getIn(root, path)
  const set = (next: unknown) => onRootChange(setIn(root as Record<string, unknown>, path, next))

  const help = field.help ? <Help id={helpId}>{field.help}</Help> : null

  switch (field.kind) {
    case 'text':
    case 'url':
    case 'email':
    case 'date': {
      const current = typeof value === 'string' ? value : ''
      const invalid =
        (field.kind === 'url' && current && !/^https?:\/\/\S+\.\S+/.test(current)) ||
        (field.kind === 'email' && current && !/^\S+@\S+\.\S+$/.test(current))
      return (
        <div>
          <div className='flex items-end justify-between gap-3'>
            <Label htmlFor={id} label={field.label} required={field.required} />
            {field.maxLength && <Counter value={current} max={field.maxLength} />}
          </div>
          <input
            id={id}
            type={field.kind === 'date' ? 'date' : field.kind === 'email' ? 'email' : 'text'}
            inputMode={field.kind === 'url' ? 'url' : undefined}
            value={current}
            placeholder={field.placeholder}
            aria-describedby={field.help ? helpId : undefined}
            aria-invalid={invalid || undefined}
            onChange={event => set(event.target.value)}
            className={cn(inputClass, invalid && 'border-vermilion')}
          />
          {invalid && <Help>{field.kind === 'url' ? 'This should be a full link starting with https://' : 'This doesn’t look like an email address.'}</Help>}
          {help}
        </div>
      )
    }

    case 'textarea': {
      const current = typeof value === 'string' ? value : ''
      return (
        <div>
          <div className='flex items-end justify-between gap-3'>
            <Label htmlFor={id} label={field.label} required={field.required} />
            {field.maxLength && <Counter value={current} max={field.maxLength} />}
          </div>
          <textarea
            id={id}
            rows={field.rows ?? 3}
            value={current}
            placeholder={field.placeholder}
            aria-describedby={field.help ? helpId : undefined}
            onChange={event => set(event.target.value)}
            className={cn(inputClass, 'resize-y leading-relaxed')}
          />
          {help}
        </div>
      )
    }

    case 'rich':
      return (
        <div>
          <Label htmlFor={id} label={field.label} required={field.required} />
          <RichEditor id={id} value={typeof value === 'string' ? value : ''} onChange={set} rows={field.rows} describedBy={field.help ? helpId : undefined} />
          {help}
        </div>
      )

    case 'number':
      return (
        <div>
          <Label htmlFor={id} label={field.label} />
          <input id={id} type='number' value={typeof value === 'number' ? value : 0} onChange={event => set(Number(event.target.value))} className={inputClass} />
          {help}
        </div>
      )

    case 'color': {
      const current = typeof value === 'string' ? value : '#000000'
      return (
        <div>
          <Label htmlFor={id} label={field.label} />
          <div className='flex items-center gap-2'>
            <input id={id} type='color' value={current} onChange={event => set(event.target.value)} className='h-10 w-12 cursor-pointer rounded-[8px] border border-ink/20 bg-paper-hi p-1' />
            <input value={current} aria-label={`${field.label} code`} onChange={event => set(event.target.value)} className={cn(inputClass, 'max-w-36 font-mono text-[13px]')} />
          </div>
        </div>
      )
    }

    case 'toggle':
      return (
        <label className='flex cursor-pointer items-start gap-3'>
          <span className='relative mt-0.5 inline-flex shrink-0'>
            <input type='checkbox' checked={Boolean(value)} onChange={event => set(event.target.checked)} className='peer sr-only' />
            <span className='h-6 w-10 rounded-full bg-ink/20 transition-colors peer-checked:bg-vermilion peer-focus-visible:ring-4 peer-focus-visible:ring-vermilion/25' />
            <span className='absolute top-1 left-1 size-4 rounded-full bg-paper-hi shadow transition-transform peer-checked:translate-x-4' />
          </span>
          <span>
            <span className='block text-[14px] font-semibold text-ink'>{field.label}</span>
            {field.help && <span className='mt-0.5 block text-[12.5px]/snug text-ash'>{field.help}</span>}
          </span>
        </label>
      )

    case 'select':
      return (
        <div>
          <Label htmlFor={id} label={field.label} />
          <select id={id} value={typeof value === 'string' ? value : ''} onChange={event => set(event.target.value)} className={cn(inputClass, 'appearance-none bg-[url(\'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23625c58" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>\')] bg-[length:18px] bg-[right_12px_center] bg-no-repeat pr-10')}>
            {field.options.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {help}
        </div>
      )

    case 'image':
      return (
        <div>
          <Label label={field.label} required={field.required} />
          <ImageEditor field={field} value={value as ImageValue} onChange={set} />
          {help}
        </div>
      )

    case 'file':
      return (
        <div>
          <Label label={field.label} />
          <FileEditor field={field} value={typeof value === 'string' ? value : ''} onChange={set} />
          {help}
        </div>
      )

    case 'strings':
      return (
        <div>
          <Label htmlFor={id} label={field.label} required={field.required} />
          <StringsEditor field={field} value={value as string[]} onChange={set} />
          {help}
        </div>
      )

    case 'group':
      return <GroupEditor field={field} value={value} onChange={set} depth={depth} />

    case 'list':
      return (
        <div>
          <div className='mb-2 flex items-end justify-between gap-3'>
            <span className='text-[13px] font-semibold text-ink'>{field.label}</span>
            <span className='font-mono text-[11px] text-ash'>{Array.isArray(value) ? value.length : 0}</span>
          </div>
          <ListEditor field={field} value={value as Record<string, unknown>[]} onChange={set} depth={depth} />
          {help}
        </div>
      )
  }
}

function GroupEditor({ field, value, onChange, depth }: { field: Extract<Field, { kind: 'group' }>; value: unknown; onChange: (value: unknown) => void; depth: number }) {
  const [open, setOpen] = useState(!field.collapsed)

  return (
    <fieldset className='min-w-0 rounded-[12px] border border-ink/15 bg-paper/60'>
      <legend className='sr-only'>{field.label}</legend>
      <button type='button' aria-expanded={open} onClick={() => setOpen(current => !current)} className='flex w-full items-center gap-2.5 px-3.5 py-3 text-left'>
        <ChevronDownIcon className={cn('size-4 text-ash transition-transform', !open && '-rotate-90')} />
        <span className='text-[13px] font-semibold tracking-[0.02em] text-ink'>{field.label}</span>
      </button>
      {open && (
        <div className='space-y-5 border-t border-ink/10 px-4 pt-4 pb-5'>
          {field.help && <Help>{field.help}</Help>}
          {field.fields.map(child => (
            <FieldEditor key={child.key} field={child} root={value ?? {}} depth={depth + 1} onRootChange={onChange} />
          ))}
        </div>
      )}
    </fieldset>
  )
}
