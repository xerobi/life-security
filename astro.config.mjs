// @ts-check

import { satteri } from '@astrojs/markdown-satteri'
import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import Sonda from 'sonda/vite'

import { readBlogPages, readContentPages } from './sitemap-pages.mjs'
import { wikiReferences } from './src/lib/wiki-references.mjs'

const locales = ['en', 'bn', 'ar', 'hi', 'zh-Hans', 'es', 'fr', 'ru', 'pt', 'ur', 'id']
const defaultLocale = 'en'

// The public URL of the deployed site.

const site = 'https://www.lifesecurity.org'

const contentPages = new Map([
  ...readContentPages('content', locales),
  ...readBlogPages('blog', locales),
])

// https://astro.build/config
export default defineConfig({
  site,
  integrations: [
    react(),
    mdx(),
    sitemap({
      // Adds <xhtml:link hreflang> alternates between translations.
      i18n: { defaultLocale, locales: Object.fromEntries(locales.map((l) => [l, l])) },
      serialize(item) {
        const segments = new URL(item.url).pathname.split('/').filter(Boolean)
        const locale = locales.includes(segments[0]) ? segments[0] : defaultLocale
        const path = (locales.includes(segments[0]) ? segments.slice(1) : segments).join('/')
        if (path === '' || path === 'emergency-numbers' || path.startsWith('assess')) return item // a locale's home page
        if (path === '404') return undefined
        // Only list pages that really exist in that language. A page that merely falls back to the English
        // text would be duplicate content.
        const page = contentPages.get(`${locale}:${path}`)
        if (!page) return undefined
        if (page.updated) item.lastmod = page.updated
        return item
      },
    }),
  ],
  i18n: {
    locales,
    defaultLocale,
    routing: { prefixDefaultLocale: false },
  },
  output: 'static',
  // Turns `[1]` into a citation linked to the numbered "References" list. Applies to .md and .mdx.
  markdown: { processor: satteri({ hastPlugins: [wikiReferences] }) },
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  vite: {
    build: {
      sourcemap: true,
    },
    plugins: [tailwindcss(), Sonda()],
  },
})
