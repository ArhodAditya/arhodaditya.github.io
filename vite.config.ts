import { readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const contentPath = fileURLToPath(new URL('./src/content/content.json', import.meta.url))

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * Writes the page title, description, share card and structured data into index.html from content.json, so a
 * change made in the editor reaches search engines and link previews, not just the page itself.
 */
function seoFromContent(): Plugin {
  return {
    name: 'seo-from-content',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        if (!ctx.filename.endsWith('/index.html') || ctx.filename.includes('/admin/')) return html

        const content = JSON.parse(readFileSync(contentPath, 'utf8'))
        const { seo, profile, hero } = content
        const site = String(profile.url || 'https://arhodaditya.github.io/').replace(/\/?$/, '/')
        const absolute = (path: string) => (/^https?:/.test(path) ? path : `${site}${String(path).replace(/^\//, '')}`)

        const jsonLd = {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: profile.name,
          url: site,
          image: absolute(seo.ogImage),
          jobTitle: seo.jobTitle,
          description: seo.description,
          email: `mailto:${profile.email}`,
          address: { '@type': 'PostalAddress', addressLocality: profile.location },
          alumniOf: content.education?.school ? { '@type': 'CollegeOrUniversity', name: content.education.school } : undefined,
          knowsAbout: content.about.skills.flatMap((group: { items: string[] }) => group.items).slice(0, 20),
          sameAs: profile.socials.map((social: { href: string }) => social.href),
        }

        const values: Record<string, string> = {
          SEO_TITLE: seo.title,
          SEO_DESCRIPTION: seo.description,
          SEO_NAME: profile.name,
          SEO_FIRST_NAME: profile.firstName,
          SEO_LAST_NAME: profile.lastName,
          SEO_URL: site,
          SEO_IMAGE: absolute(seo.ogImage),
          SEO_IMAGE_ALT: seo.ogImageAlt,
          SEO_PORTRAIT: hero.portrait.src,
        }

        return html
          .replace(/__(SEO_[A-Z_]+)__/g, (match, key: string) => (key in values ? escapeHtml(values[key]) : match))
          .replace(
            '<!--__SEO_JSONLD__-->',
            `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
          )
      },
    },
  }
}

/**
 * Locks the editor page down in production: it may only load code from this site and only talk to GitHub's API,
 * so a pasted token can't be sent anywhere else. (Left out in dev, where Vite injects inline scripts.)
 */
function adminCsp(): Plugin {
  const policy = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    'font-src https://fonts.gstatic.com',
    "img-src 'self' data: blob: https://avatars.githubusercontent.com",
    "connect-src 'self' https://api.github.com",
    "frame-src 'self'",
    "base-uri 'self'",
    "form-action 'none'",
    "object-src 'none'",
  ].join('; ')

  return {
    name: 'admin-csp',
    apply: 'build',
    transformIndexHtml(html, ctx) {
      if (!ctx.filename.includes('/admin/')) return html
      return html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // arhodaditya.github.io is a GitHub Pages *user* site, served from the domain root
  base: '/',
  plugins: [seoFromContent(), adminCsp(), react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      // Two pages: the portfolio, and the no-code editor at /admin/
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        admin: fileURLToPath(new URL('./admin/index.html', import.meta.url)),
      },
      output: {
        // React on its own, so the editor doesn't download the site's animation code
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react'
        },
      },
    },
  },
})
