import { defaultLocale, isLocale, type Locale, localePath, locales } from '@/i18n/ui'
import { must } from '@/lib/must'

import { type CollectionEntry, getCollection, render } from 'astro:content'

// ---------------------------------------------------------------------------
// Public types
// ---------------------------------------------------------------------------

export interface Doc {
  locale: Locale
  /** Top-level folder, e.g. `basic-knowledge`. */
  section: string
  /** Display title of that top-level folder (from its `meta.json`). */
  sectionLabel: string
  /** URL path without locale prefix, e.g. `basic-knowledge` or `basic-knowledge/foo/bar`. */
  path: string
  /** True when this locale has no translation and the default-locale file is shown. */
  fallback: boolean
  /** `true` for `…/index.mdx`, which is the page of its folder. */
  isIndex: boolean
  isSectionIndex: boolean
  entry: CollectionEntry<'docs'>
}

export interface TocHeading {
  depth: number
  slug: string
  text: string
}

export type NavNode =
  | { type: 'page'; title: string; href: string; icon?: string; active: boolean }
  | {
      type: 'folder'
      id: string
      title: string
      icon?: string
      defaultOpen: boolean
      collapsible: boolean
      /** Contains the current page. */
      active: boolean
      children: NavNode[]
    }
  | { type: 'separator'; title?: string }
  | { type: 'link'; title: string; href: string; icon?: string; external: boolean }

/** One top-level topic (a folder directly under `content/<locale>/`). */
export interface NavGroup {
  id: string
  label: string
  icon?: string
  items: NavNode[]
}

export interface SearchEntry {
  title: string
  section: string
  href: string
  headings: { text: string; href: string }[]
}

export interface PagerLink {
  title: string
  href: string
  section: string
}

export interface Crumb {
  label: string
  href?: string
}

// ---------------------------------------------------------------------------
// meta.json → tree
// ---------------------------------------------------------------------------

interface Meta {
  title?: string
  description?: string
  icon?: string
  pages?: string[]
  defaultOpen?: boolean
  collapsible?: boolean
  order?: number
}

type TreeNode =
  | { type: 'page'; name: string; doc: Doc }
  | {
      type: 'folder'
      name: string
      path: string
      title: string
      icon?: string
      order: number
      defaultOpen: boolean
      collapsible: boolean
      children: TreeNode[]
    }
  | { type: 'separator'; title?: string }
  | { type: 'link'; title: string; href: string; icon?: string }

interface Built {
  docs: Doc[]
  roots: TreeNode[]
  /** Every folder, including ones hidden from navigation: title and index page (for breadcrumbs). */
  folders: Map<string, { title: string; index?: Doc }>
}

const prettify = (name: string) =>
  name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

/**
 * `en/basic-knowledge` | `en/basic-knowledge/foo` → locale + path parts.
 * Astro drops a trailing `index` from entry ids, so `foo/index.mdx` and `foo.mdx` look identical by id;
 * the file path tells them apart.
 */
function parse(entry: CollectionEntry<'docs'>) {
  const [locale, ...rest] = entry.id.split('/')
  if (!isLocale(locale)) return null
  const isIndex = /(^|[\\/])index\.mdx?$/.test(entry.filePath ?? '')
  if (rest.at(-1) === 'index') rest.pop()
  if (rest.length === 0) return null
  return {
    locale,
    section: rest[0],
    path: rest.join('/'),
    isIndex,
    isSectionIndex: rest.length === 1,
  }
}

const LINK = /^(?:\[([^\]]+)\])?\[([^\]]+)\]\(([^)]+)\)$/
const SEPARATOR = /^---(.*)---$/

function childrenOf(docs: Doc[], folder: string) {
  const prefix = folder ? `${folder}/` : ''
  const pages = new Map<string, Doc>()
  const folderNames = new Set<string>()
  let index: Doc | undefined
  for (const doc of docs) {
    if (doc.path === folder) {
      if (doc.isIndex) index = doc
      continue
    }
    if (!doc.path.startsWith(prefix)) continue
    const parts = doc.path.slice(prefix.length).split('/')
    if (parts.length > 1 || doc.isIndex) folderNames.add(parts[0])
    else pages.set(parts[0], doc)
  }
  for (const name of folderNames) pages.delete(name) // a folder wins over a page with the same name
  return { pages, folderNames, index }
}

function buildFolder(
  docs: Doc[],
  metaOf: (folder: string) => Meta,
  locale: Locale,
  folder: string,
  folders: Built['folders'],
): TreeNode[] {
  const { pages, folderNames, index } = childrenOf(docs, folder)
  const meta = metaOf(folder)
  const candidates = new Map<string, TreeNode>()

  for (const name of folderNames) {
    const path = folder ? `${folder}/${name}` : name
    const folderMeta = metaOf(path)
    const folderIndex = docs.find((d) => d.path === path && d.isIndex)
    const title = folderMeta.title ?? folderIndex?.entry.data.title ?? prettify(name)
    folders.set(path, { title, index: folderIndex })
    candidates.set(name, {
      type: 'folder',
      name,
      path,
      title,
      icon: folderMeta.icon ?? folderIndex?.entry.data.icon,
      order: folderMeta.order ?? 0,
      defaultOpen: folderMeta.defaultOpen ?? false,
      collapsible: folderMeta.collapsible ?? true,
      children: buildFolder(docs, metaOf, locale, path, folders),
    })
  }
  for (const [name, doc] of pages) candidates.set(name, { type: 'page', name, doc })
  if (index) candidates.set('index', { type: 'page', name: 'index', doc: index })

  const titleOf = (n: TreeNode) =>
    n.type === 'page' ? n.doc.entry.data.title : n.type === 'folder' ? n.title : ''
  const orderOf = (n: TreeNode) =>
    n.type === 'page' ? n.doc.entry.data.order : n.type === 'folder' ? n.order : 0
  const sorted = (nodes: TreeNode[]) =>
    nodes.sort((a, b) => orderOf(a) - orderOf(b) || titleOf(a).localeCompare(titleOf(b), locale))

  const tokens = meta.pages ?? ['...']
  const excluded = new Set(tokens.filter((t) => t.startsWith('!')).map((t) => t.slice(1)))
  const used = new Set<string>()
  const out: TreeNode[] = []

  // The folder's own page leads unless `pages` places or excludes it explicitly.
  if (index && !tokens.includes('index') && !excluded.has('index')) {
    out.push(must(candidates.get('index')))
    used.add('index')
  }
  const rest = () => {
    const left = [...candidates].filter(([name]) => !used.has(name) && !excluded.has(name))
    for (const [name] of left) used.add(name)
    return sorted(left.map(([, node]) => node))
  }

  for (const token of tokens) {
    if (token === '...') out.push(...rest())
    else if (token === 'z...a') out.push(...rest().reverse())
    else if (token.startsWith('!')) continue
    else if (token === '---') out.push({ type: 'separator' })
    else if (SEPARATOR.test(token))
      out.push({ type: 'separator', title: must(token.match(SEPARATOR))[1].trim() || undefined })
    else if (LINK.test(token)) {
      const [, icon, title, href] = must(token.match(LINK))
      out.push({ type: 'link', title, href, icon })
    } else {
      const node = candidates.get(token)
      if (node && !used.has(token)) {
        out.push(node)
        used.add(token)
      } else if (!node && import.meta.env.DEV) {
        console.warn(`[meta.json] "${folder || '(root)'}": "${token}" matches no page or folder`)
      }
    }
  }
  return out
}

let cache: Promise<Map<Locale, Built>> | undefined

async function load() {
  const [entries, metaEntries] = await Promise.all([getCollection('docs'), getCollection('meta')])

  const native = new Map<Locale, Map<string, Doc>>(locales.map((l) => [l, new Map()]))
  for (const entry of entries) {
    const p = parse(entry)
    if (!p) continue
    must(native.get(p.locale)).set(p.path, { ...p, sectionLabel: '', fallback: false, entry })
  }

  const metas = new Map<Locale, Map<string, Meta>>(locales.map((l) => [l, new Map()]))
  for (const entry of metaEntries) {
    const [locale, ...rest] = entry.id.split('/')
    if (!isLocale(locale)) continue
    rest.pop() // "meta"
    must(metas.get(locale)).set(rest.join('/'), entry.data)
  }

  const result = new Map<Locale, Built>()
  for (const locale of locales) {
    const merged = new Map<string, Doc>()
    // Start from the default locale so untranslated pages still exist …
    for (const [path, doc] of must(native.get(defaultLocale)))
      merged.set(path, { ...doc, locale, fallback: locale !== defaultLocale })
    // … then overlay real translations.
    for (const [path, doc] of must(native.get(locale))) merged.set(path, doc)
    const docs = [...merged.values()]

    // Translations override the default-locale meta field by field.
    const metaOf = (folder: string): Meta => ({
      ...must(metas.get(defaultLocale)).get(folder),
      ...must(metas.get(locale)).get(folder),
    })
    const folders: Built['folders'] = new Map()
    const roots = buildFolder(docs, metaOf, locale, '', folders)
    for (const doc of docs) {
      doc.sectionLabel =
        folders.get(doc.section)?.title ??
        (doc.isSectionIndex ? doc.entry.data.title : prettify(doc.section))
    }
    result.set(locale, { docs, roots, folders })
  }
  return result
}

async function built(locale: Locale) {
  cache ??= load()
  return must((await cache).get(locale))
}

const flatten = (nodes: TreeNode[]): Doc[] =>
  nodes.flatMap((n) =>
    n.type === 'page' ? [n.doc] : n.type === 'folder' ? flatten(n.children) : [],
  )

// ---------------------------------------------------------------------------
// Queries
// ---------------------------------------------------------------------------

/** Every page for a locale: navigation order first, then pages hidden from navigation. */
export async function getDocs(locale: Locale): Promise<Doc[]> {
  const { docs, roots } = await built(locale)
  const ordered = flatten(roots)
  const seen = new Set(ordered.map((d) => d.path))
  const hidden = docs.filter((d) => !seen.has(d.path)).sort((a, b) => a.path.localeCompare(b.path))
  return [...ordered, ...hidden]
}

export async function getDoc(locale: Locale, path: string) {
  return (await getDocs(locale)).find((d) => d.path === path)
}

const headingCache = new Map<string, TocHeading[]>()

/** Headings for the auto table of contents (h2–h3). Ids come from Astro's built-in heading slugger. */
export async function getHeadings(doc: Doc): Promise<TocHeading[]> {
  const cached = headingCache.get(doc.entry.id)
  if (cached) return cached
  const { headings } = await render(doc.entry)
  const result = headings
    .filter((h) => h.depth >= 2 && h.depth <= 3)
    .map((h) => ({ depth: h.depth, slug: h.slug, text: h.text }))
  headingCache.set(doc.entry.id, result)
  return result
}

/** Header links: one per top-level topic that has at least one page, in `content/<locale>/meta.json` order. */
export async function getSectionLinks(locale: Locale) {
  const { roots } = await built(locale)
  const links: { section: string; label: string; href: string }[] = []
  for (const node of roots) {
    if (node.type !== 'page' && node.type !== 'folder') continue
    const first = flatten([node])[0]
    if (!first) continue
    links.push({
      section: node.name,
      label: node.type === 'folder' ? node.title : node.doc.entry.data.title,
      href: localePath(locale, first.path),
    })
  }
  return links
}

function toNav(nodes: TreeNode[], locale: Locale, currentPath: string): NavNode[] {
  return nodes.map((node): NavNode => {
    switch (node.type) {
      case 'page':
        return {
          type: 'page',
          title: node.doc.entry.data.title,
          href: localePath(locale, node.doc.path),
          icon: node.doc.entry.data.icon,
          active: node.doc.path === currentPath,
        }
      case 'folder': {
        const children = toNav(node.children, locale, currentPath)
        const active = children.some((c) => (c.type === 'page' || c.type === 'folder') && c.active)
        return {
          type: 'folder',
          id: node.path,
          title: node.title,
          icon: node.icon,
          defaultOpen: node.defaultOpen,
          collapsible: node.collapsible,
          active,
          children,
        }
      }
      case 'separator':
        return node
      case 'link':
        return { ...node, external: /^https?:\/\//i.test(node.href) }
      default:
        return node satisfies never
    }
  })
}

/** Sidebar data. Pass `section` to get only that topic (omit for every topic). */
export async function getNavGroups(
  locale: Locale,
  currentPath: string,
  section?: string,
): Promise<NavGroup[]> {
  const { roots } = await built(locale)
  const groups: NavGroup[] = []
  for (const node of roots) {
    if (node.type !== 'page' && node.type !== 'folder') continue
    if (section && node.name !== section) continue
    const items = toNav(node.type === 'folder' ? node.children : [node], locale, currentPath)
    if (!items.length) continue
    groups.push(
      node.type === 'folder'
        ? { id: node.name, label: node.title, icon: node.icon, items }
        : {
            id: node.name,
            label: node.doc.entry.data.title,
            icon: node.doc.entry.data.icon,
            items,
          },
    )
  }
  return groups
}

/** Home › Topic › Folder … (ancestors only; the page itself is added by the caller). */
export async function getBreadcrumb(doc: Doc): Promise<Crumb[]> {
  const { folders } = await built(doc.locale)
  const segments = doc.path.split('/')
  const crumbs: Crumb[] = []
  for (let i = 1; i < segments.length; i++) {
    const path = segments.slice(0, i).join('/')
    const folder = folders.get(path)
    crumbs.push({
      label: folder?.title ?? prettify(segments[i - 1]),
      href: folder?.index ? localePath(doc.locale, folder.index.path) : undefined,
    })
  }
  return crumbs
}

/** Neighbouring pages in navigation order (follows every `meta.json`). Pages hidden from navigation have none. */
export async function getPrevNext(
  locale: Locale,
  path: string,
): Promise<{ prev?: PagerLink; next?: PagerLink }> {
  const { roots } = await built(locale)
  const pages = flatten(roots)
  const i = pages.findIndex((d) => d.path === path)
  const link = (d?: Doc): PagerLink | undefined =>
    d && { title: d.entry.data.title, href: localePath(locale, d.path), section: d.sectionLabel }
  return i === -1 ? {} : { prev: link(pages[i - 1]), next: link(pages[i + 1]) }
}

export async function getSearchIndex(locale: Locale): Promise<SearchEntry[]> {
  const docs = await getDocs(locale)
  return Promise.all(
    docs.map(async (doc) => {
      const href = localePath(locale, doc.path)
      return {
        title: doc.entry.data.title,
        section: doc.sectionLabel,
        href,
        headings: (await getHeadings(doc)).map((h) => ({
          text: h.text,
          href: `${href}#${h.slug}`,
        })),
      }
    }),
  )
}
