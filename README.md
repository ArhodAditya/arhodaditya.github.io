# arhodaditya.github.io

Portfolio of **Aditya Sen Gupta**, a full-stack developer and growth marketer in Chattogram, Bangladesh.

**Live site:** https://arhodaditya.github.io/ · **Editor:** https://arhodaditya.github.io/admin/

## Editing the site without code

Every word, link and picture on the site lives in one file, `src/content/content.json`. The editor at
**`/admin/`** edits that file for you: change anything, watch the live preview update as you type, then press
**Publish**. The editor saves your change to this repository as one commit, GitHub Actions rebuilds the site, and
it's live in about two minutes.

### One-time setup (about two minutes)

The editor saves straight to GitHub, so it needs a key that can only touch this repository:

1. On GitHub open **Settings → Developer settings → Personal access tokens → Fine-grained tokens** and choose
   **Generate new token** (direct link: https://github.com/settings/personal-access-tokens/new).
2. Name it *Portfolio editor* and pick an expiry. Under **Repository access** choose **Only select
   repositories** → `arhodaditya.github.io`.
3. Under **Repository permissions** set **Contents** to **Read and write**. Optionally set **Actions** to
   **Read-only**, so the editor can tell you the moment your change is live.
4. Generate the token, open https://arhodaditya.github.io/admin/, paste it and choose **Open the editor**.

The token stays in your browser (tick or untick *Keep me signed in on this device*) and is only ever sent to
`api.github.com`; the editor page has a Content-Security-Policy that blocks every other address. Anyone without a
token for this repository can open `/admin/` but can't change anything. When the token expires, make a new one the
same way. Use **Try it first (demo)** on the sign-in page to explore the editor without saving anything.

### What the editor does

- **Live preview** of the real site, on desktop or phone, that scrolls to the section you're editing.
- **Every section**: profile and links, hero, the "Dear tomorrow" notes, services, projects (featured or "more
  work"), experience, about and skills, education, writing, contact, the scrolling ticker, and search and sharing
  (page title, description and the share picture LinkedIn and WhatsApp show).
- **Pictures and your CV**: upload or drag in a file. Big photos are scaled down and converted to WebP
  automatically. They're committed with your text in the same publish.
- **Safety nets**: undo (Ctrl/Cmd+Z), "reset this section", unpublished changes kept in your browser across
  refreshes, checks for broken links and missing fields before publishing, a warning if the content changed on
  GitHub since you opened the editor, a backup download/restore, and a publish history with links to each commit.
- **Ctrl/Cmd+S** opens Publish.

Rich text fields accept `**bold**`, `*italic*`, `` `code` `` and `[link text](https://…)`.

## How it's built

Vite + React 19 + TypeScript + Tailwind CSS v4, with Motion for animation. The hero is the Elias editorial hero
(`src/components/ui/elias-author-hero.tsx`).

| Path | Purpose |
| --- | --- |
| `src/content/content.json` | All the site's content (edited by `/admin/`) |
| `src/content/types.ts` | The shape of `content.json` |
| `src/components/` | The page sections |
| `src/admin/` | The editor: GitHub client, form schema, fields, live preview |
| `admin/index.html` | The editor's page |
| `public/` | Pictures, the CV, favicon, share card, `robots.txt`, `sitemap.xml` |
| `vite.config.ts` | Writes the title, description, share card and structured data into `index.html` from `content.json` at build time |

To add a new kind of field: add it to `content.json`, `types.ts`, the component that shows it, and one line in
`src/admin/schema.ts`.

## Run locally

```bash
npm ci
npm run dev        # site at http://localhost:5173, editor at http://localhost:5173/admin/
npm run build      # type-checks and builds to dist/
```

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub Pages on every push to `main`,
including the commits the editor makes. (Repository **Settings → Pages → Source** must be **GitHub Actions**.)

---

© 2026 Aditya Sen Gupta · Chattogram, Bangladesh
