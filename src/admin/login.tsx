import { useState } from 'react'
import { ArrowRightIcon, ExternalLinkIcon, EyeIcon, EyeOffIcon, KeyRoundIcon, LockIcon, SparklesIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { RepoConfig } from './github'

const STEPS = [
  <>
    Open <strong>GitHub → Settings → Developer settings → Fine-grained tokens</strong> and choose{' '}
    <strong>Generate new token</strong> (the button below opens that page).
  </>,
  <>
    Name it <em>Portfolio editor</em>, pick an expiry (90 days is a good balance), and under{' '}
    <strong>Repository access</strong> choose <strong>Only select repositories</strong> → your portfolio repository.
  </>,
  <>
    Under <strong>Permissions → Repository permissions</strong>, set <strong>Contents</strong> to{' '}
    <strong>Read and write</strong>. Optionally set <strong>Actions</strong> to <strong>Read-only</strong> so the
    editor can tell you the moment your changes are live.
  </>,
  <>Generate the token, copy it, and paste it here. GitHub shows it only once.</>,
]

export function Login({
  config,
  onConfigChange,
  onSignIn,
  onDemo,
  busy,
  error,
}: {
  config: RepoConfig
  onConfigChange: (config: RepoConfig) => void
  onSignIn: (token: string, remember: boolean) => void
  onDemo: () => void
  busy: boolean
  error: string
}) {
  const [token, setToken] = useState('')
  const [remember, setRemember] = useState(true)
  const [reveal, setReveal] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)

  return (
    <main className='min-h-dvh bg-paper px-4 py-10 sm:py-16'>
      <div className='mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14'>
        <section>
          <p className='font-mono text-[11px] tracking-[0.24em] text-ash uppercase'>Portfolio · Editor</p>
          <h1 className='mt-4 font-display text-[clamp(2.75rem,7vw,4.75rem)] leading-[0.86] font-black tracking-[-0.03em] uppercase'>
            Edit your <span className='text-vermilion'>site.</span>
          </h1>
          <p className='mt-6 max-w-md text-lg/relaxed text-ash'>
            Change any word, project, link or picture on your portfolio, see it live as you type, then publish. No code,
            and it’s online in about two minutes.
          </p>

          <form
            className='mt-10 rounded-[16px] border border-ink/15 bg-paper-hi p-5 shadow-[0_30px_60px_-40px_rgb(23_20_18/0.5)] sm:p-7'
            onSubmit={event => {
              event.preventDefault()
              if (token.trim()) onSignIn(token.trim(), remember)
            }}
          >
            <label htmlFor='token' className='flex items-center gap-2 text-[13px] font-semibold text-ink'>
              <KeyRoundIcon className='size-4 text-vermilion' /> GitHub access token
            </label>
            <div className='mt-2 flex items-center rounded-[10px] border border-ink/20 bg-paper-hi transition focus-within:border-ink focus-within:ring-4 focus-within:ring-vermilion/15'>
              <input
                id='token'
                type={reveal ? 'text' : 'password'}
                autoComplete='off'
                spellCheck={false}
                value={token}
                onChange={event => setToken(event.target.value)}
                placeholder='github_pat_…'
                className='min-w-0 flex-1 bg-transparent px-3.5 py-3 font-mono text-[14px] focus:outline-none'
              />
              <button
                type='button'
                onClick={() => setReveal(current => !current)}
                aria-label={reveal ? 'Hide token' : 'Show token'}
                className='mr-1 grid size-9 place-items-center rounded-full text-ash hover:bg-ink/5 hover:text-ink'
              >
                {reveal ? <EyeOffIcon className='size-4' /> : <EyeIcon className='size-4' />}
              </button>
            </div>

            <label className='mt-4 flex cursor-pointer items-start gap-2.5 text-[13.5px] text-ink'>
              <input
                type='checkbox'
                checked={remember}
                onChange={event => setRemember(event.target.checked)}
                className='mt-0.5 size-4 accent-[#ff4829]'
              />
              <span>
                Keep me signed in on this device
                <span className='block text-[12.5px] text-ash'>Untick on a shared computer: you’ll be signed out when the tab closes.</span>
              </span>
            </label>

            {error && (
              <p role='alert' className='mt-4 rounded-[10px] bg-vermilion/10 px-3.5 py-2.5 text-[13.5px] font-medium text-[#b3260f]'>
                {error}
              </p>
            )}

            <button
              type='submit'
              disabled={busy || !token.trim()}
              className='mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-[13px] font-semibold tracking-[0.08em] text-paper-hi uppercase transition hover:bg-ink/85 disabled:opacity-40'
            >
              {busy ? 'Checking…' : 'Open the editor'}
              {!busy && <ArrowRightIcon className='size-4' />}
            </button>

            <button
              type='button'
              onClick={onDemo}
              className='mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-ink/20 text-[13px] font-semibold text-ink transition hover:border-ink'
            >
              <SparklesIcon className='size-4 text-vermilion' /> Try it first (demo, nothing is saved)
            </button>

            <button
              type='button'
              onClick={() => setShowAdvanced(current => !current)}
              className='mt-5 text-[12.5px] font-semibold text-ash underline decoration-ink/20 underline-offset-4 hover:text-ink'
            >
              {showAdvanced ? 'Hide' : 'Show'} repository settings
            </button>
            {showAdvanced && (
              <div className='mt-3 grid gap-3 sm:grid-cols-2'>
                {(
                  [
                    ['owner', 'Owner'],
                    ['repo', 'Repository'],
                    ['branch', 'Branch'],
                    ['contentPath', 'Content file'],
                  ] as const
                ).map(([key, label]) => (
                  <label key={key} className='text-[12.5px] font-semibold text-ink'>
                    {label}
                    <input
                      value={config[key]}
                      onChange={event => onConfigChange({ ...config, [key]: event.target.value.trim() })}
                      className='mt-1 w-full rounded-[8px] border border-ink/20 bg-paper-hi px-3 py-2 font-mono text-[12.5px] font-normal focus:border-ink focus:outline-none'
                    />
                  </label>
                ))}
              </div>
            )}
          </form>
        </section>

        <section className='lg:pt-24'>
          <div className='rounded-[16px] bg-ink p-6 text-paper sm:p-8'>
            <h2 className='font-display text-2xl font-black tracking-[-0.01em] uppercase'>One-time setup</h2>
            <p className='mt-2 text-[14.5px]/relaxed text-paper/70'>
              The editor saves straight to your GitHub repository, so it needs a key that can only touch that one
              repository. It takes about two minutes.
            </p>
            <ol className='mt-6 space-y-4'>
              {STEPS.map((step, index) => (
                <li key={index} className='flex gap-3.5 text-[14px]/relaxed text-paper/85 [&_strong]:font-semibold [&_strong]:text-paper'>
                  <span className='grid size-6 shrink-0 place-items-center rounded-full bg-vermilion font-mono text-[11px] font-semibold text-paper-hi'>
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <a
              href='https://github.com/settings/personal-access-tokens/new'
              target='_blank'
              rel='noreferrer'
              className='mt-7 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2.5 text-[13px] font-semibold text-ink transition hover:bg-paper-hi'
            >
              Create the token on GitHub <ExternalLinkIcon className='size-4' />
            </a>
          </div>

          <ul className='mt-6 space-y-3 px-1 text-[13px]/relaxed text-ash'>
            {[
              'Your token stays in this browser. It is sent only to GitHub, never to anyone else.',
              'Only someone with a token for your repository can save changes. Everyone else just sees this page.',
              'Every publish is a normal Git commit, so you can always see or undo a change on GitHub.',
            ].map(line => (
              <li key={line} className={cn('flex gap-2.5')}>
                <LockIcon className='mt-0.5 size-3.5 shrink-0 text-vermilion' />
                {line}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
