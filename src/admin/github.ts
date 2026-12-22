/**
 * A small GitHub REST client for the editor. It reads content.json from the repository and publishes changes as
 * one commit (content plus any new pictures) using the Git Data API, which is what makes "Publish" atomic.
 *
 * The token only ever goes to api.github.com, and the page's Content-Security-Policy blocks every other host.
 */

export interface RepoConfig {
  owner: string
  repo: string
  branch: string
  contentPath: string
}

export interface Upload {
  /** Repository path, e.g. public/uploads/bidxi-desktop-1735000000.webp */
  repoPath: string
  /** The site path stored in content.json, e.g. /uploads/bidxi-desktop-1735000000.webp */
  sitePath: string
  base64: string
  blobUrl: string
  size: number
}

export interface LoadedContent {
  text: string
  sha: string
}

export interface DeployState {
  status: 'queued' | 'in_progress' | 'completed' | 'unknown'
  conclusion: string | null
  url: string | null
}

export class GitHubError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

/** Raised when content.json changed on GitHub after the editor loaded it */
export class ConflictError extends Error {}

const API = 'https://api.github.com'

export function defaultRepoConfig(): RepoConfig {
  const host = window.location.hostname
  const match = /^([a-z0-9-]+)\.github\.io$/i.exec(host)
  const owner = match ? match[1] : 'ArhodAditya'

  return { owner, repo: `${owner.toLowerCase()}.github.io`, branch: 'main', contentPath: 'src/content/content.json' }
}

export function decodeBase64Utf8(base64: string): string {
  const binary = atob(base64.replace(/\s/g, ''))
  const bytes = Uint8Array.from(binary, char => char.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export function encodeBase64(bytes: Uint8Array): string {
  let binary = ''
  const chunk = 0x8000
  for (let i = 0; i < bytes.length; i += chunk) binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
  return btoa(binary)
}

export class GitHub {
  private token: string
  readonly config: RepoConfig

  constructor(token: string, config: RepoConfig) {
    this.token = token
    this.config = config
  }

  private get repoPath() {
    return `/repos/${encodeURIComponent(this.config.owner)}/${encodeURIComponent(this.config.repo)}`
  }

  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const response = await fetch(`${API}${path}`, {
      ...init,
      cache: 'no-store',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${this.token}`,
        'X-GitHub-Api-Version': '2022-11-28',
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        ...init.headers,
      },
    })

    if (!response.ok) {
      let message = response.statusText
      try {
        const body = (await response.json()) as { message?: string }
        if (body.message) message = body.message
      } catch {
        /* keep the status text */
      }
      throw new GitHubError(response.status, message)
    }

    return (await response.json()) as T
  }

  /** Checks the token and that it can write to the repository; returns who is signed in */
  async verify(): Promise<{ login: string; avatar: string; name: string }> {
    let user: { login: string; avatar_url: string; name: string | null }
    try {
      user = await this.request('/user')
    } catch (error) {
      if (error instanceof GitHubError && error.status === 401) {
        throw new Error('GitHub didn’t accept that token. Check you copied all of it, and that it hasn’t expired.')
      }
      throw error
    }

    let repo: { permissions?: { push?: boolean } }
    try {
      repo = await this.request(this.repoPath)
    } catch (error) {
      if (error instanceof GitHubError && error.status === 404) {
        throw new Error(
          `This token can’t see ${this.config.owner}/${this.config.repo}. When you create it, pick “Only select repositories” and choose that repository.`,
        )
      }
      throw error
    }

    if (repo.permissions && repo.permissions.push === false) {
      throw new Error('This token can read the repository but not change it. Give it “Contents: Read and write”.')
    }

    return { login: user.login, avatar: user.avatar_url, name: user.name ?? user.login }
  }

  async loadContent(): Promise<LoadedContent> {
    const { contentPath, branch } = this.config
    const file = await this.request<{ content: string; sha: string; encoding: string }>(
      `${this.repoPath}/contents/${contentPath}?ref=${encodeURIComponent(branch)}`,
    )
    return { text: decodeBase64Utf8(file.content), sha: file.sha }
  }

  /**
   * Publishes the content (and new pictures) as one commit on the branch. Unless `force` is set it refuses when
   * content.json changed on GitHub since `expectedSha`, so two tabs can't silently overwrite each other.
   */
  async publish(options: {
    text: string
    uploads: Upload[]
    message: string
    expectedSha: string
    force?: boolean
  }): Promise<{ commitSha: string; contentSha: string; commitUrl: string }> {
    const { branch, contentPath } = this.config
    const repo = this.repoPath

    const ref = await this.request<{ object: { sha: string } }>(`${repo}/git/ref/heads/${encodeURIComponent(branch)}`)
    const headSha = ref.object.sha
    const head = await this.request<{ tree: { sha: string } }>(`${repo}/git/commits/${headSha}`)

    if (!options.force) {
      const current = await this.request<{ sha: string }>(`${repo}/contents/${contentPath}?ref=${headSha}`)
      if (current.sha !== options.expectedSha) throw new ConflictError('Content changed on GitHub')
    }

    const contentBlob = await this.request<{ sha: string }>(`${repo}/git/blobs`, {
      method: 'POST',
      body: JSON.stringify({ content: options.text, encoding: 'utf-8' }),
    })

    const uploadBlobs = await Promise.all(
      options.uploads.map(async upload => {
        const blob = await this.request<{ sha: string }>(`${repo}/git/blobs`, {
          method: 'POST',
          body: JSON.stringify({ content: upload.base64, encoding: 'base64' }),
        })
        return { path: upload.repoPath, sha: blob.sha }
      }),
    )

    const tree = await this.request<{ sha: string }>(`${repo}/git/trees`, {
      method: 'POST',
      body: JSON.stringify({
        base_tree: head.tree.sha,
        tree: [
          { path: contentPath, mode: '100644', type: 'blob', sha: contentBlob.sha },
          ...uploadBlobs.map(blob => ({ path: blob.path, mode: '100644', type: 'blob', sha: blob.sha })),
        ],
      }),
    })

    const commit = await this.request<{ sha: string; html_url: string }>(`${repo}/git/commits`, {
      method: 'POST',
      body: JSON.stringify({ message: options.message, tree: tree.sha, parents: [headSha] }),
    })

    await this.request(`${repo}/git/refs/heads/${encodeURIComponent(branch)}`, {
      method: 'PATCH',
      body: JSON.stringify({ sha: commit.sha, force: false }),
    })

    return { commitSha: commit.sha, contentSha: contentBlob.sha, commitUrl: commit.html_url }
  }

  /** The GitHub Actions run that publishes a commit, if the token may read Actions; null when it can't tell */
  async deployState(commitSha: string): Promise<DeployState | null> {
    try {
      const result = await this.request<{
        workflow_runs: { status: string; conclusion: string | null; html_url: string }[]
      }>(`${this.repoPath}/actions/runs?head_sha=${commitSha}&per_page=5`)
      const run = result.workflow_runs[0]
      if (!run) return { status: 'queued', conclusion: null, url: null }
      const status = (['queued', 'in_progress', 'completed'] as const).find(value => value === run.status) ?? 'in_progress'
      return { status, conclusion: run.conclusion, url: run.html_url }
    } catch {
      return null
    }
  }

  /** The last few times content.json was published, for the History panel */
  async history(): Promise<{ sha: string; message: string; date: string; url: string }[]> {
    const commits = await this.request<
      { sha: string; html_url: string; commit: { message: string; author: { date: string } } }[]
    >(`${this.repoPath}/commits?path=${encodeURIComponent(this.config.contentPath)}&sha=${encodeURIComponent(this.config.branch)}&per_page=8`)

    return commits.map(item => ({
      sha: item.sha,
      message: item.commit.message.split('\n')[0],
      date: item.commit.author.date,
      url: item.html_url,
    }))
  }

  get actionsUrl() {
    return `https://github.com/${this.config.owner}/${this.config.repo}/actions`
  }
}
