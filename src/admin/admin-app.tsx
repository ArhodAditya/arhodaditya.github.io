import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  CheckCircle2Icon,
  CircleAlertIcon,
  DownloadIcon,
  ExternalLinkIcon,
  EyeIcon,
  HistoryIcon,
  LoaderCircleIcon,
  LogOutIcon,
  MoreHorizontalIcon,
  PencilLineIcon,
  RotateCcwIcon,
  Undo2Icon,
  UploadIcon,
  XIcon,
} from 'lucide-react'
import { DEFAULT_CONTENT, type SiteContent } from '@/content'
import { cn } from '@/lib/utils'
import { EditorToolsContext, FieldEditor, type EditorTools } from './fields'
import { prepareUpload, formatBytes } from './files'
import { ConflictError, defaultRepoConfig, GitHub, GitHubError, type DeployState, type RepoConfig, type Upload } from './github'
import { Login } from './login'
import { getIn, setIn, splitPath } from './paths'
import { Preview } from './preview'
import { SECTIONS, type Section } from './schema'
import { validate } from './validate'

/* ------------------------------ Storage ------------------------------ */

const TOKEN_KEY = 'portfolio-editor:token'
const CONFIG_KEY = 'portfolio-editor:repo'
const DRAFT_KEY = 'portfolio-editor:draft'

const readToken = () => sessionStorage.getItem(TOKEN_KEY) ?? localStorage.getItem(TOKEN_KEY)

function readConfig(): RepoConfig {
  try {
    const saved = JSON.parse(localStorage.getItem(CONFIG_KEY) ?? 'null') as RepoConfig | null
    if (saved?.owner && saved.repo) return { ...defaultRepoConfig(), ...saved }
  } catch {
    /* fall back to the default */
  }
  return defaultRepoConfig()
}

interface SavedDraft {
  baseSha: string
  savedAt: number
  content: SiteContent
}

/** Content.json is written with two-space indents and a final newline, like the file in the repository */
const serialize = (content: SiteContent) => `${JSON.stringify(content, null, 2)}\n`

const sectionValue = (content: SiteContent, section: Section) =>
  section.root ? getIn(content, splitPath(section.root)) : Object.fromEntries(section.fields.map(field => [field.key, getIn(content, splitPath(field.key))]))

/* ------------------------------ Publish state ------------------------------ */

type Phase =
  | { step: 'idle' }
  | { step: 'confirm' }
  | { step: 'saving' }
  | { step: 'building'; commitUrl: string; commitSha: string; deploy: DeployState | null; startedAt: number }
  | { step: 'live'; commitUrl: string }
  | { step: 'failed'; message: string; conflict?: boolean }

/* ------------------------------ The editor ------------------------------ */

export function AdminApp() {
  const [config, setConfig] = useState<RepoConfig>(readConfig)
  const [client, setClient] = useState<GitHub | null>(null)
  const [demo, setDemo] = useState(false)
  const [user, setUser] = useState<{ login: string; avatar: string; name: string } | null>(null)
  const [signingIn, setSigningIn] = useState(false)
  const [loginError, setLoginError] = useState('')

  const [base, setBase] = useState<{ content: SiteContent; sha: string } | null>(null)
  const [draft, setDraft] = useState<SiteContent | null>(null)
  const [past, setPast] = useState<SiteContent[]>([])
  const [uploads, setUploads] = useState<Upload[]>([])
  const [restored, setRestored] = useState<{ savedAt: number; stale: boolean } | null>(null)

  const [active, setActive] = useState(SECTIONS[0].id)
  const [phase, setPhase] = useState<Phase>({ step: 'idle' })
  const [message, setMessage] = useState('')
  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit')
  const [menuOpen, setMenuOpen] = useState(false)
  // undefined: closed · null: loading · array: loaded
  const [historyItems, setHistoryItems] = useState<{ sha: string; message: string; date: string; url: string }[] | null | undefined>(undefined)
  const importInput = useRef<HTMLInputElement>(null)

  const section = SECTIONS.find(item => item.id === active) ?? SECTIONS[0]

  /* ---------- Signing in and loading ---------- */

  const load = useCallback(async (github: GitHub | null) => {
    let content: SiteContent
    let sha: string

    if (github) {
      const file = await github.loadContent()
      content = JSON.parse(file.text) as SiteContent
      sha = file.sha
    } else {
      content = structuredClone(DEFAULT_CONTENT)
      sha = 'demo'
    }

    setBase({ content, sha })

    // Bring back unsaved changes from an earlier visit
    try {
      const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? 'null') as SavedDraft | null
      if (saved && github && JSON.stringify(saved.content) !== JSON.stringify(content)) {
        setDraft(saved.content)
        setRestored({ savedAt: saved.savedAt, stale: saved.baseSha !== sha })
        return
      }
    } catch {
      /* ignore a broken draft */
    }
    setDraft(content)
  }, [])

  const signIn = useCallback(
    async (token: string, remember: boolean, quiet = false) => {
      setSigningIn(true)
      setLoginError('')
      const github = new GitHub(token, config)
      try {
        const who = await github.verify()
        sessionStorage.removeItem(TOKEN_KEY)
        localStorage.removeItem(TOKEN_KEY)
        ;(remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token)
        localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
        await load(github)
        setUser(who)
        setClient(github)
      } catch (error) {
        if (!quiet) setLoginError(error instanceof Error ? error.message : 'Something went wrong. Try again.')
        if (error instanceof GitHubError && error.status === 401) {
          sessionStorage.removeItem(TOKEN_KEY)
          localStorage.removeItem(TOKEN_KEY)
        }
      } finally {
        setSigningIn(false)
      }
    },
    [config, load],
  )

  // Signed in before? Pick up where we left off
  const tried = useRef(false)
  useEffect(() => {
    if (tried.current) return
    tried.current = true
    const token = readToken()
    if (token) void signIn(token, Boolean(localStorage.getItem(TOKEN_KEY)), true)
  }, [signIn])

  const startDemo = async () => {
    setDemo(true)
    setUser({ login: 'demo', avatar: '', name: 'Demo' })
    await load(null)
  }

  const signOut = () => {
    if (dirty && !window.confirm('You have unpublished changes. They stay saved in this browser. Sign out anyway?')) return
    sessionStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(TOKEN_KEY)
    setClient(null)
    setUser(null)
    setDemo(false)
    setBase(null)
    setDraft(null)
    setPast([])
    setUploads([])
    setMenuOpen(false)
  }

  /* ---------- Editing ---------- */

  const dirty = useMemo(() => Boolean(base && draft && (uploads.length > 0 || JSON.stringify(base.content) !== JSON.stringify(draft))), [base, draft, uploads])

  const changedSections = useMemo(() => {
    if (!base || !draft) return new Set<string>()
    return new Set(SECTIONS.filter(item => JSON.stringify(sectionValue(base.content, item)) !== JSON.stringify(sectionValue(draft, item))).map(item => item.id))
  }, [base, draft])

  const problems = useMemo(() => (draft ? validate(draft) : []), [draft])

  // Group quick keystrokes into one undo step
  const lastPush = useRef(0)
  const update = useCallback((next: SiteContent) => {
    setDraft(current => {
      if (current && Date.now() - lastPush.current > 800) {
        setPast(history => [...history.slice(-60), current])
      }
      lastPush.current = Date.now()
      return next
    })
  }, [])

  const undo = useCallback(() => {
    setPast(history => {
      if (history.length === 0) return history
      setDraft(history[history.length - 1])
      lastPush.current = 0
      return history.slice(0, -1)
    })
  }, [])

  // Keep the draft in this browser so nothing is lost on a refresh
  useEffect(() => {
    if (!draft || !base || demo) return
    const timer = window.setTimeout(() => {
      if (JSON.stringify(draft) === JSON.stringify(base.content)) localStorage.removeItem(DRAFT_KEY)
      else localStorage.setItem(DRAFT_KEY, JSON.stringify({ baseSha: base.sha, savedAt: Date.now(), content: draft } satisfies SavedDraft))
    }, 400)
    return () => window.clearTimeout(timer)
  }, [draft, base, demo])

  // Warn before leaving with unpublished changes
  useEffect(() => {
    if (!dirty) return
    const onLeave = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', onLeave)
    return () => window.removeEventListener('beforeunload', onLeave)
  }, [dirty])

  const tools: EditorTools = useMemo(
    () => ({
      pick: async (file, folder, maxWidth) => {
        const upload = await prepareUpload(file, folder, maxWidth)
        setUploads(current => [...current, upload])
        return { sitePath: upload.sitePath, width: upload.width, height: upload.height }
      },
      resolve: path => {
        const upload = uploads.find(item => item.sitePath === path)
        if (upload) return upload.blobUrl
        if (/^(https?:|data:|blob:)/.test(path)) return path
        return new URL(path.replace(/^\//, ''), new URL('../', window.location.href)).href
      },
    }),
    [uploads],
  )

  const assets = useMemo(() => Object.fromEntries(uploads.map(upload => [upload.sitePath, upload.blobUrl])), [uploads])

  /* ---------- Publishing ---------- */

  const usedUploads = useCallback((content: SiteContent) => {
    const text = JSON.stringify(content)
    return uploads.filter(upload => text.includes(upload.sitePath))
  }, [uploads])

  const defaultMessage = () => {
    const names = SECTIONS.filter(item => changedSections.has(item.id)).map(item => item.label)
    return names.length ? `Update portfolio: ${names.join(', ')}` : 'Update portfolio content'
  }

  const publish = async (force = false) => {
    if (!draft || !base) return
    setPhase({ step: 'saving' })

    if (demo || !client) {
      await new Promise(resolve => setTimeout(resolve, 900))
      setBase({ content: draft, sha: 'demo' })
      setUploads([])
      setPhase({ step: 'live', commitUrl: '' })
      return
    }

    try {
      const result = await client.publish({
        text: serialize(draft),
        uploads: usedUploads(draft),
        message: `${message.trim() || defaultMessage()}\n\nPublished with the portfolio editor.`,
        expectedSha: base.sha,
        force,
      })
      setBase({ content: draft, sha: result.contentSha })
      setUploads([])
      setRestored(null)
      localStorage.removeItem(DRAFT_KEY)
      setPhase({ step: 'building', commitUrl: result.commitUrl, commitSha: result.commitSha, deploy: null, startedAt: Date.now() })
    } catch (error) {
      if (error instanceof ConflictError) {
        setPhase({ step: 'failed', conflict: true, message: 'Your content was changed on GitHub after you opened the editor (maybe from another tab or a code push).' })
      } else if (error instanceof GitHubError && (error.status === 403 || error.status === 404)) {
        setPhase({ step: 'failed', message: 'GitHub refused to save. Check the token still has “Contents: Read and write” for this repository.' })
      } else {
        setPhase({ step: 'failed', message: error instanceof Error ? error.message : 'Publishing failed. Your changes are still here; try again.' })
      }
    }
  }

  // Follow the GitHub Actions run until the site is live
  useEffect(() => {
    if (phase.step !== 'building' || !client) return
    let stopped = false
    const tick = async () => {
      const deploy = await client.deployState(phase.commitSha)
      if (stopped) return
      if (deploy?.status === 'completed') {
        if (deploy.conclusion === 'success') setPhase({ step: 'live', commitUrl: phase.commitUrl })
        else setPhase({ step: 'failed', message: `Your changes were saved, but the site build failed (${deploy.conclusion}). Open the build on GitHub to see why.` })
        return
      }
      setPhase(current => (current.step === 'building' ? { ...current, deploy } : current))
    }
    void tick()
    const timer = window.setInterval(tick, 6000)
    return () => {
      stopped = true
      window.clearInterval(timer)
    }
  }, [phase.step, client]) // eslint-disable-line react-hooks/exhaustive-deps

  // Ctrl/Cmd+S opens Publish, Ctrl/Cmd+Z undoes when not typing in a field
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const mod = event.metaKey || event.ctrlKey
      if (mod && event.key.toLowerCase() === 's') {
        event.preventDefault()
        if (dirty) setPhase({ step: 'confirm' })
      }
      const typing = event.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)
      if (mod && !event.shiftKey && event.key.toLowerCase() === 'z' && !typing) {
        event.preventDefault()
        undo()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dirty, undo])

  /* ---------- Backup ---------- */

  const download = () => {
    if (!draft) return
    const blob = new Blob([serialize(draft)], { type: 'application/json' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `portfolio-content-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(link.href)
    setMenuOpen(false)
  }

  const importFile = async (file: File | undefined) => {
    if (!file) return
    try {
      const parsed = JSON.parse(await file.text()) as SiteContent
      if (!parsed.profile || !parsed.work || !parsed.hero) throw new Error('missing parts')
      update(parsed)
    } catch {
      window.alert('That file isn’t a portfolio backup.')
    }
    setMenuOpen(false)
  }

  const openHistory = async () => {
    setMenuOpen(false)
    if (!client) {
      setHistoryItems([])
      return
    }
    setHistoryItems(null)
    try {
      setHistoryItems(await client.history())
    } catch {
      setHistoryItems([])
    }
  }

  /* ---------- Screens ---------- */

  if (!user || !draft || !base) {
    return (
      <Login
        config={config}
        onConfigChange={setConfig}
        onSignIn={(token, remember) => void signIn(token, remember)}
        onDemo={() => void startDemo()}
        busy={signingIn}
        error={loginError}
      />
    )
  }

  const liveUrl = draft.profile.url || '/'
  const pendingBytes = usedUploads(draft).reduce((sum, upload) => sum + upload.size, 0)

  return (
    <EditorToolsContext.Provider value={tools}>
      <div className='flex h-dvh flex-col overflow-hidden bg-paper text-ink'>
        {/* Top bar */}
        <header className='flex items-center gap-3 border-b border-ink/10 bg-paper-hi px-3 py-2.5 sm:px-5'>
          <a href={liveUrl} target='_blank' rel='noreferrer' className='font-display text-xl font-black tracking-[-0.04em] text-vermilion uppercase'>
            {draft.profile.firstName || 'Portfolio'}
          </a>
          <span className='hidden font-mono text-[11px] tracking-[0.2em] text-ash uppercase sm:inline'>Editor</span>
          {demo && <span className='rounded-full bg-vermilion/12 px-2.5 py-1 text-[11px] font-semibold text-[#b3260f]'>Demo · nothing is saved</span>}

          <StatusPill dirty={dirty} changed={changedSections.size} phase={phase} />

          <div className='ml-auto flex items-center gap-1.5'>
            <button
              type='button'
              onClick={undo}
              disabled={past.length === 0}
              title='Undo (Ctrl+Z)'
              className='hidden items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-semibold text-ink transition hover:bg-ink/5 disabled:opacity-30 sm:inline-flex'
            >
              <Undo2Icon className='size-4' /> Undo
            </button>
            <button
              type='button'
              disabled={!dirty}
              onClick={() => {
                if (window.confirm('Throw away every unpublished change and go back to what’s live?')) {
                  setPast(history => [...history, draft])
                  setDraft(base.content)
                  setUploads([])
                  setRestored(null)
                  localStorage.removeItem(DRAFT_KEY)
                }
              }}
              className='hidden items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-semibold text-ink transition hover:bg-ink/5 disabled:opacity-30 md:inline-flex'
            >
              <RotateCcwIcon className='size-4' /> Discard
            </button>
            <button
              type='button'
              disabled={!dirty || phase.step === 'saving'}
              onClick={() => {
                setMessage('')
                setPhase({ step: 'confirm' })
              }}
              className='inline-flex h-10 items-center gap-2 rounded-full bg-vermilion px-5 text-[13px] font-semibold tracking-[0.06em] text-paper-hi uppercase shadow-[0_10px_24px_-12px_rgb(255_72_41/0.8)] transition hover:brightness-95 disabled:bg-ink/20 disabled:shadow-none'
            >
              Publish
            </button>
            <div className='relative'>
              <button
                type='button'
                aria-label='More'
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(open => !open)}
                className='grid size-10 place-items-center rounded-full text-ink transition hover:bg-ink/5'
              >
                {user.avatar ? <img src={user.avatar} alt='' className='size-7 rounded-full' /> : <MoreHorizontalIcon className='size-5' />}
              </button>
              {menuOpen && (
                <div className='absolute top-12 right-0 z-30 w-64 overflow-hidden rounded-[14px] border border-ink/15 bg-paper-hi py-1.5 shadow-[0_24px_50px_-20px_rgb(23_20_18/0.45)]'>
                  <p className='px-4 py-2 text-[12px] text-ash'>
                    Signed in as <strong className='text-ink'>{user.login}</strong>
                    {client && (
                      <>
                        <br />
                        {client.config.owner}/{client.config.repo} · {client.config.branch}
                      </>
                    )}
                  </p>
                  <MenuItem icon={EyeIcon} label='Open the live site' href={liveUrl} />
                  <MenuItem icon={HistoryIcon} label='Publish history' onClick={() => void openHistory()} />
                  <MenuItem icon={DownloadIcon} label='Download a backup' onClick={download} />
                  <MenuItem icon={UploadIcon} label='Restore from a backup' onClick={() => importInput.current?.click()} />
                  <MenuItem icon={LogOutIcon} label='Sign out' onClick={signOut} />
                </div>
              )}
              <input ref={importInput} type='file' accept='application/json' hidden onChange={event => void importFile(event.target.files?.[0])} />
            </div>
          </div>
        </header>

        {/* Phone: switch between the form and the preview */}
        <div className='flex border-b border-ink/10 bg-paper-hi xl:hidden'>
          {(['edit', 'preview'] as const).map(view => (
            <button
              key={view}
              type='button'
              aria-pressed={mobileView === view}
              onClick={() => setMobileView(view)}
              className={cn('flex-1 py-2.5 text-[13px] font-semibold', mobileView === view ? 'border-b-2 border-vermilion text-ink' : 'text-ash')}
            >
              {view === 'edit' ? 'Edit' : 'Preview'}
            </button>
          ))}
        </div>

        <div className='flex min-h-0 flex-1'>
          {/* Sections */}
          <nav aria-label='Sections' className={cn('w-60 shrink-0 overflow-y-auto border-r border-ink/10 bg-paper-hi px-2.5 py-4', mobileView === 'preview' ? 'hidden xl:block' : 'hidden md:block')}>
            <ul className='space-y-0.5'>
              {SECTIONS.map(item => {
                const Icon = item.icon
                const hasProblem = problems.some(problem => problem.section === item.id)
                return (
                  <li key={item.id}>
                    <button
                      type='button'
                      aria-current={active === item.id ? 'page' : undefined}
                      onClick={() => setActive(item.id)}
                      className={cn(
                        'flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-left text-[14px] transition-colors',
                        active === item.id ? 'bg-ink text-paper-hi' : 'text-ink hover:bg-ink/[0.05]',
                      )}
                    >
                      <Icon className={cn('size-4 shrink-0', active === item.id ? 'text-vermilion' : 'text-ash')} strokeWidth={1.8} />
                      <span className='flex-1 truncate font-medium'>{item.label}</span>
                      {hasProblem ? (
                        <CircleAlertIcon className='size-4 text-vermilion' aria-label='Needs attention' />
                      ) : (
                        changedSections.has(item.id) && <span className='size-2 rounded-full bg-vermilion' aria-label='Changed' />
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
            <p className='mt-6 px-3 text-[12px]/relaxed text-ash'>
              Changes save in this browser as you go. <strong className='text-ink'>Publish</strong> puts them online.
            </p>
          </nav>

          {/* Form */}
          <main className={cn('min-w-0 flex-1 overflow-x-hidden overflow-y-auto', mobileView === 'preview' && 'hidden xl:block')}>
            {/* Section picker for phones */}
            <div className='border-b border-ink/10 bg-paper-hi px-4 py-2.5 md:hidden'>
              <label htmlFor='section-picker' className='sr-only'>
                Section
              </label>
              <select
                id='section-picker'
                value={active}
                onChange={event => setActive(event.target.value)}
                className='w-full rounded-[10px] border border-ink/20 bg-paper-hi px-3 py-2.5 text-[15px] font-semibold'
              >
                {SECTIONS.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                    {changedSections.has(item.id) ? ' •' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className='mx-auto max-w-[760px] px-4 py-8 sm:px-8 sm:py-10'>
              {restored && (
                <div className='mb-6 flex items-start gap-3 rounded-[12px] border border-ink/15 bg-paper-hi p-4 text-[13.5px]/relaxed'>
                  <PencilLineIcon className='mt-0.5 size-4 shrink-0 text-vermilion' />
                  <p className='flex-1'>
                    I brought back the changes you hadn’t published yet, from {new Date(restored.savedAt).toLocaleString()}.
                    {restored.stale && ' The live content has changed since then, so publishing these will replace those newer changes.'}
                  </p>
                  <button
                    type='button'
                    onClick={() => {
                      setDraft(base.content)
                      setRestored(null)
                      localStorage.removeItem(DRAFT_KEY)
                    }}
                    className='shrink-0 rounded-full border border-ink/20 px-3 py-1 text-[12.5px] font-semibold hover:border-ink'
                  >
                    Start fresh
                  </button>
                  <button type='button' aria-label='Dismiss' onClick={() => setRestored(null)} className='text-ash hover:text-ink'>
                    <XIcon className='size-4' />
                  </button>
                </div>
              )}

              <p className='font-mono text-[11px] tracking-[0.2em] text-vermilion uppercase'>
                {String(SECTIONS.indexOf(section) + 1).padStart(2, '0')} / {SECTIONS.length}
              </p>
              <h1 className='mt-2 font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-[0.9] font-black tracking-[-0.025em] uppercase'>{section.label}</h1>
              <p className='mt-3 max-w-xl text-[15px]/relaxed text-ash'>{section.intro}</p>

              {problems.some(problem => problem.section === section.id) && (
                <ul className='mt-5 space-y-1 rounded-[12px] bg-vermilion/10 px-4 py-3 text-[13.5px] text-[#b3260f]'>
                  {problems
                    .filter(problem => problem.section === section.id)
                    .map(problem => (
                      <li key={problem.message} className='flex gap-2'>
                        <CircleAlertIcon className='mt-0.5 size-4 shrink-0' /> {problem.message}
                      </li>
                    ))}
                </ul>
              )}

              <div className='mt-8 space-y-6'>
                {section.fields.map(field => (
                  <FieldEditor
                    key={`${section.id}-${field.key}`}
                    field={field}
                    root={section.root ? getIn(draft, splitPath(section.root)) : draft}
                    onRootChange={next => update(section.root ? setIn(draft, splitPath(section.root), next) : (next as unknown as SiteContent))}
                  />
                ))}
              </div>

              {changedSections.has(section.id) && (
                <button
                  type='button'
                  onClick={() => {
                    const value = sectionValue(base.content, section)
                    update(section.root ? setIn(draft, splitPath(section.root), value) : { ...draft, ...(value as object) })
                  }}
                  className='mt-10 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ash underline decoration-ink/20 underline-offset-4 hover:text-ink'
                >
                  <RotateCcwIcon className='size-3.5' /> Reset this section to what’s live
                </button>
              )}
            </div>
          </main>

          {/* Preview */}
          <aside className={cn('min-w-0 border-l border-ink/10 xl:block xl:w-[46%] 2xl:w-[50%]', mobileView === 'preview' ? 'block flex-1' : 'hidden')}>
            <Preview content={draft} assets={assets} anchor={section.anchor} liveUrl={liveUrl} />
          </aside>
        </div>
      </div>

      {phase.step !== 'idle' && (
        <PublishDialog
          phase={phase}
          demo={demo}
          problems={problems}
          changed={SECTIONS.filter(item => changedSections.has(item.id)).map(item => item.label)}
          pendingFiles={usedUploads(draft).length}
          pendingBytes={pendingBytes}
          message={message}
          placeholder={defaultMessage()}
          onMessage={setMessage}
          onPublish={() => void publish()}
          onForce={() => void publish(true)}
          onReload={() => {
            if (client) void load(client).then(() => setPhase({ step: 'idle' }))
          }}
          onGoTo={id => {
            setActive(id)
            setPhase({ step: 'idle' })
          }}
          onClose={() => setPhase({ step: 'idle' })}
          liveUrl={liveUrl}
          actionsUrl={client?.actionsUrl ?? ''}
        />
      )}

      {historyItems !== undefined && <HistoryDialog items={historyItems} onClose={() => setHistoryItems(undefined)} actionsUrl={client?.actionsUrl ?? ''} />}
    </EditorToolsContext.Provider>
  )
}

/* ------------------------------ Small pieces ------------------------------ */

function MenuItem({ icon: Icon, label, onClick, href }: { icon: typeof EyeIcon; label: string; onClick?: () => void; href?: string }) {
  const className = 'flex w-full items-center gap-3 px-4 py-2.5 text-left text-[14px] text-ink transition-colors hover:bg-ink/[0.05]'
  const content = (
    <>
      <Icon className='size-4 text-ash' /> {label}
    </>
  )
  return href ? (
    <a href={href} target='_blank' rel='noreferrer' className={className}>
      {content}
    </a>
  ) : (
    <button type='button' onClick={onClick} className={className}>
      {content}
    </button>
  )
}

function StatusPill({ dirty, changed, phase }: { dirty: boolean; changed: number; phase: Phase }) {
  let text = 'Everything is live'
  let tone = 'text-[#1d7a52] bg-[#22a06b]/10'
  if (phase.step === 'saving' || phase.step === 'building') {
    text = 'Publishing…'
    tone = 'text-ink bg-ink/[0.06]'
  } else if (dirty) {
    text = changed > 0 ? `${changed} section${changed === 1 ? '' : 's'} changed` : 'New pictures to publish'
    tone = 'text-[#b3260f] bg-vermilion/10'
  }
  return <span className={cn('hidden rounded-full px-3 py-1 text-[12px] font-semibold sm:inline-flex', tone)}>{text}</span>
}

function Modal({ children, onClose, label }: { children: ReactNode; onClose?: () => void; label: string }) {
  useEffect(() => {
    if (!onClose) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className='fixed inset-0 z-50 grid place-items-center bg-ink/45 p-4 backdrop-blur-[2px]' onMouseDown={event => event.target === event.currentTarget && onClose?.()}>
      <div role='dialog' aria-modal='true' aria-label={label} className='max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-[18px] bg-paper-hi p-6 shadow-[0_40px_80px_-30px_rgb(23_20_18/0.6)] sm:p-7'>
        {children}
      </div>
    </div>
  )
}

function PublishDialog(props: {
  phase: Phase
  demo: boolean
  problems: { section: string; message: string }[]
  changed: string[]
  pendingFiles: number
  pendingBytes: number
  message: string
  placeholder: string
  onMessage: (value: string) => void
  onPublish: () => void
  onForce: () => void
  onReload: () => void
  onGoTo: (id: string) => void
  onClose: () => void
  liveUrl: string
  actionsUrl: string
}) {
  const { phase } = props
  const closable = phase.step !== 'saving'

  return (
    <Modal label='Publish' onClose={closable ? props.onClose : undefined}>
      {phase.step === 'confirm' && (
        <>
          <h2 className='font-display text-3xl font-black tracking-[-0.02em] uppercase'>Publish changes</h2>
          {props.problems.length > 0 ? (
            <>
              <p className='mt-3 text-[15px]/relaxed text-ash'>Fix these first, so nothing looks broken on the live site:</p>
              <ul className='mt-4 space-y-2'>
                {props.problems.map(problem => (
                  <li key={problem.message}>
                    <button type='button' onClick={() => props.onGoTo(problem.section)} className='flex w-full gap-2 rounded-[10px] bg-vermilion/10 px-3.5 py-2.5 text-left text-[13.5px] text-[#b3260f] hover:bg-vermilion/15'>
                      <CircleAlertIcon className='mt-0.5 size-4 shrink-0' /> {problem.message}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p className='mt-3 text-[15px]/relaxed text-ash'>
                {props.demo ? 'In the demo this only pretends to publish.' : 'This saves to GitHub and updates your live site in about two minutes.'}
              </p>
              <ul className='mt-5 flex flex-wrap gap-1.5'>
                {props.changed.map(name => (
                  <li key={name} className='rounded-full bg-sheet px-3 py-1 text-[13px] font-medium'>
                    {name}
                  </li>
                ))}
                {props.pendingFiles > 0 && (
                  <li className='rounded-full bg-sheet px-3 py-1 text-[13px] font-medium'>
                    {props.pendingFiles} new file{props.pendingFiles === 1 ? '' : 's'} · {formatBytes(props.pendingBytes)}
                  </li>
                )}
              </ul>
              <label htmlFor='publish-note' className='mt-6 block text-[13px] font-semibold'>
                Note for your history <span className='font-normal text-ash'>(optional)</span>
              </label>
              <input
                id='publish-note'
                value={props.message}
                placeholder={props.placeholder}
                onChange={event => props.onMessage(event.target.value)}
                onKeyDown={event => event.key === 'Enter' && props.onPublish()}
                className='mt-1.5 w-full rounded-[10px] border border-ink/20 bg-paper-hi px-3.5 py-2.5 text-[14.5px] focus:border-ink focus:ring-4 focus:ring-vermilion/15 focus:outline-none'
              />
            </>
          )}
          <div className='mt-7 flex justify-end gap-2'>
            <button type='button' onClick={props.onClose} className='rounded-full px-4 py-2.5 text-[13px] font-semibold hover:bg-ink/5'>
              Keep editing
            </button>
            {props.problems.length === 0 && (
              <button type='button' onClick={props.onPublish} className='rounded-full bg-vermilion px-5 py-2.5 text-[13px] font-semibold tracking-[0.06em] text-paper-hi uppercase hover:brightness-95'>
                Publish now
              </button>
            )}
          </div>
        </>
      )}

      {(phase.step === 'saving' || phase.step === 'building') && (
        <>
          <h2 className='font-display text-3xl font-black tracking-[-0.02em] uppercase'>Publishing…</h2>
          <ol className='mt-6 space-y-4'>
            <Step done={phase.step === 'building'} active={phase.step === 'saving'} label='Saving to GitHub' />
            <Step
              done={false}
              active={phase.step === 'building'}
              label={phase.step === 'building' && phase.deploy === null ? 'Building your site (usually 1–2 minutes)' : 'Building your site'}
              detail={phase.step === 'building' && phase.deploy?.url ? phase.deploy.url : undefined}
            />
            <Step done={false} active={false} label='Live' />
          </ol>
          {phase.step === 'building' && (
            <p className='mt-6 text-[13.5px]/relaxed text-ash'>
              Your changes are saved. You can keep editing or close this; the site updates on its own.{' '}
              {props.actionsUrl && (
                <a href={props.actionsUrl} target='_blank' rel='noreferrer' className='font-semibold text-ink underline decoration-vermilion underline-offset-4'>
                  Watch the build on GitHub
                </a>
              )}
            </p>
          )}
          {phase.step === 'building' && (
            <div className='mt-6 flex justify-end'>
              <button type='button' onClick={props.onClose} className='rounded-full border border-ink/20 px-4 py-2.5 text-[13px] font-semibold hover:border-ink'>
                Keep editing
              </button>
            </div>
          )}
        </>
      )}

      {phase.step === 'live' && (
        <>
          <CheckCircle2Icon className='size-10 text-[#22a06b]' />
          <h2 className='mt-4 font-display text-3xl font-black tracking-[-0.02em] uppercase'>{props.demo ? 'That’s how it works' : 'You’re live'}</h2>
          <p className='mt-3 text-[15px]/relaxed text-ash'>
            {props.demo
              ? 'In the real editor your site would now update in about two minutes. Sign in with a token to publish for real.'
              : 'Your site has been rebuilt with these changes. If you still see the old version, refresh the page once.'}
          </p>
          <div className='mt-7 flex flex-wrap justify-end gap-2'>
            {phase.commitUrl && (
              <a href={phase.commitUrl} target='_blank' rel='noreferrer' className='inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-semibold hover:bg-ink/5'>
                See the change on GitHub
              </a>
            )}
            {!props.demo && (
              <a href={props.liveUrl} target='_blank' rel='noreferrer' className='inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-paper-hi hover:bg-ink/85'>
                Open the site <ExternalLinkIcon className='size-4' />
              </a>
            )}
            <button type='button' onClick={props.onClose} className='rounded-full border border-ink/20 px-4 py-2.5 text-[13px] font-semibold hover:border-ink'>
              Done
            </button>
          </div>
        </>
      )}

      {phase.step === 'failed' && (
        <>
          <CircleAlertIcon className='size-10 text-vermilion' />
          <h2 className='mt-4 font-display text-3xl font-black tracking-[-0.02em] uppercase'>{phase.conflict ? 'Someone else changed it' : 'That didn’t work'}</h2>
          <p className='mt-3 text-[15px]/relaxed text-ash'>{phase.message}</p>
          {phase.conflict && (
            <p className='mt-3 text-[14px]/relaxed text-ash'>
              <strong className='text-ink'>Load latest</strong> throws away your edits here and shows what’s on GitHub.{' '}
              <strong className='text-ink'>Publish mine anyway</strong> replaces what’s on GitHub with your version.
            </p>
          )}
          <div className='mt-7 flex flex-wrap justify-end gap-2'>
            {phase.conflict ? (
              <>
                <button type='button' onClick={props.onReload} className='rounded-full px-4 py-2.5 text-[13px] font-semibold hover:bg-ink/5'>
                  Load latest
                </button>
                <button type='button' onClick={props.onForce} className='rounded-full bg-vermilion px-5 py-2.5 text-[13px] font-semibold text-paper-hi hover:brightness-95'>
                  Publish mine anyway
                </button>
              </>
            ) : (
              <>
                {props.actionsUrl && (
                  <a href={props.actionsUrl} target='_blank' rel='noreferrer' className='rounded-full px-4 py-2.5 text-[13px] font-semibold hover:bg-ink/5'>
                    Open GitHub
                  </a>
                )}
                <button type='button' onClick={props.onClose} className='rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-paper-hi hover:bg-ink/85'>
                  Back to editing
                </button>
              </>
            )}
          </div>
        </>
      )}
    </Modal>
  )
}

function Step({ done, active, label, detail }: { done: boolean; active: boolean; label: string; detail?: string }) {
  return (
    <li className='flex items-center gap-3'>
      <span className={cn('grid size-7 place-items-center rounded-full', done ? 'bg-[#22a06b] text-paper-hi' : active ? 'bg-ink text-paper-hi' : 'bg-ink/10 text-ash')}>
        {done ? <CheckCircle2Icon className='size-4' /> : active ? <LoaderCircleIcon className='size-4 animate-spin' /> : <span className='size-1.5 rounded-full bg-current' />}
      </span>
      <span className={cn('text-[15px]', done || active ? 'font-semibold text-ink' : 'text-ash')}>{label}</span>
      {detail && (
        <a href={detail} target='_blank' rel='noreferrer' className='ml-auto text-[12px] font-semibold text-ash underline underline-offset-4 hover:text-ink'>
          Details
        </a>
      )}
    </li>
  )
}

function HistoryDialog({ items, onClose, actionsUrl }: { items: { sha: string; message: string; date: string; url: string }[] | null; onClose: () => void; actionsUrl: string }) {
  return (
    <Modal label='Publish history' onClose={onClose}>
      <h2 className='font-display text-3xl font-black tracking-[-0.02em] uppercase'>History</h2>
      {items === null ? (
        <p className='mt-4 flex items-center gap-2 text-[15px] text-ash'>
          <LoaderCircleIcon className='size-4 animate-spin' /> Loading…
        </p>
      ) : items.length === 0 ? (
        <p className='mt-3 text-[15px]/relaxed text-ash'>Nothing to show here yet.</p>
      ) : (
        <>
          <p className='mt-3 text-[14px]/relaxed text-ash'>The last times your content changed. Open one on GitHub to see exactly what changed, or to revert it.</p>
          <ul className='mt-5 divide-y divide-ink/10 border-y border-ink/10'>
            {items.map(item => (
              <li key={item.sha}>
                <a href={item.url} target='_blank' rel='noreferrer' className='flex items-center gap-3 py-3 hover:text-vermilion'>
                  <span className='min-w-0 flex-1'>
                    <span className='block truncate text-[14.5px] font-medium'>{item.message}</span>
                    <span className='block font-mono text-[11.5px] text-ash'>{new Date(item.date).toLocaleString()}</span>
                  </span>
                  <ExternalLinkIcon className='size-4 shrink-0 text-ash' />
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className='mt-6 flex justify-end gap-2'>
        {actionsUrl && (
          <a href={actionsUrl} target='_blank' rel='noreferrer' className='rounded-full px-4 py-2.5 text-[13px] font-semibold hover:bg-ink/5'>
            Site builds
          </a>
        )}
        <button type='button' onClick={onClose} className='rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-paper-hi'>
          Close
        </button>
      </div>
    </Modal>
  )
}
