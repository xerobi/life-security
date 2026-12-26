// Build-time view of the content folder, used by the sitemap config (which cannot use `astro:content`).
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

import { gitDate } from './src/lib/git-dates.mjs'

/**
 * Same map for blog posts in `blog/<locale>/<slug>.mdx` (key `<locale>:blog/<slug>`), plus `<locale>:blog` for
 * every locale that has at least one published post. Drafts are skipped.
 */
export function readBlogPages(root, locales) {
  const pages = new Map()
  for (const locale of locales) {
    let files = []
    try {
      files = readdirSync(join(root, locale), { withFileTypes: true })
    } catch {
      continue
    }
    for (const file of files) {
      if (!file.isFile() || !/\.mdx?$/.test(file.name)) continue
      const front =
        readFileSync(join(root, locale, file.name), 'utf8').match(
          /^---\r?\n([\s\S]*?)\r?\n---/,
        )?.[1] ?? ''
      const field = (name) =>
        front
          .match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1]
          ?.trim()
          .replace(/^['"]|['"]$/g, '')
      if (field('draft') === 'true') continue
      const raw = field('updatedDate') ?? field('pubDate')
      const updated =
        gitDate(join(root, locale, file.name))?.toISOString() ??
        (raw && !Number.isNaN(Date.parse(raw)) ? new Date(raw).toISOString() : undefined)
      pages.set(`${locale}:blog/${file.name.replace(/\.mdx?$/, '')}`, { updated })
      const index = pages.get(`${locale}:blog`)
      if (!index || (updated && (!index.updated || updated > index.updated)))
        pages.set(`${locale}:blog`, { updated })
    }
  }
  return pages
}

/**
 * Returns Map<`${locale}:${path}`, { updated?: string }> for every page under `content/<locale>/`.
 * `path` matches the URL path without locale prefix; `…/index.mdx` maps to its folder.
 */
export function readContentPages(root, locales) {
  const pages = new Map()
  for (const locale of locales) {
    let files = []
    try {
      files = readdirSync(join(root, locale), { recursive: true, withFileTypes: true })
    } catch {
      continue // locale folder doesn't exist yet
    }
    for (const file of files) {
      if (!file.isFile() || !/\.mdx?$/.test(file.name)) continue
      const rel = join(file.parentPath ?? file.path, file.name).slice(join(root, locale).length + 1)
      const path = rel
        .replace(/\\/g, '/')
        .replace(/\.mdx?$/, '')
        .replace(/(^|\/)index$/, '')
      if (!path) continue
      const head = readFileSync(join(file.parentPath ?? file.path, file.name), 'utf8').slice(
        0,
        2000,
      )
      const raw = head
        .match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1]
        .match(/^updatedDate:\s*(.+)$/m)?.[1]
        ?.trim()
        .replace(/^['"]|['"]$/g, '')
      const date =
        gitDate(join(root, locale, rel))?.toISOString() ??
        (raw && !Number.isNaN(Date.parse(raw)) ? new Date(raw).toISOString() : undefined)
      pages.set(`${locale}:${path}`, { updated: date })
    }
  }
  return pages
}
