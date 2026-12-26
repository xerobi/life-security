import { defaultLocale, type Locale, localePath } from '@/i18n/ui'

import { type CollectionEntry, getCollection } from 'astro:content'

export interface Post {
  locale: Locale
  slug: string
  /** True when this locale has no translation and the default-locale file is shown. */
  fallback: boolean
  entry: CollectionEntry<'blog'>
  readingMinutes: number
}

const WORDS_PER_MINUTE = 200

function toPost(entry: CollectionEntry<'blog'>, locale: Locale, fallback: boolean): Post {
  const words = (entry.body ?? '').split(/\s+/).filter(Boolean).length
  return {
    locale,
    slug: entry.id.slice(entry.id.indexOf('/') + 1),
    fallback,
    entry,
    readingMinutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)),
  }
}

/** Newest first. Posts missing in `locale` are filled in from the default locale. */
export async function getPosts(locale: Locale): Promise<Post[]> {
  const all = (await getCollection('blog')).filter((e) => import.meta.env.DEV || !e.data.draft)
  const own = all.filter((e) => e.id.startsWith(`${locale}/`)).map((e) => toPost(e, locale, false))
  const have = new Set(own.map((p) => p.slug))
  const fallbacks =
    locale === defaultLocale
      ? []
      : all
          .filter((e) => e.id.startsWith(`${defaultLocale}/`))
          .map((e) => toPost(e, locale, true))
          .filter((p) => !have.has(p.slug))
  return [...own, ...fallbacks].sort(
    (a, b) => b.entry.data.pubDate.valueOf() - a.entry.data.pubDate.valueOf(),
  )
}

export async function getPost(locale: Locale, slug: string) {
  return (await getPosts(locale)).find((p) => p.slug === slug)
}

export const formatDate = (date: Date, locale: Locale) =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(date)

const xml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** RSS 2.0 feed of the translated posts of one locale. */
export async function rssResponse(locale: Locale, site: URL, title: string, description: string) {
  const abs = (p: string) => new URL(p, site).href
  const posts = (await getPosts(locale)).filter((p) => !p.fallback)
  const items = posts.map((p) => {
    const url = abs(localePath(locale, `blog/${p.slug}`))
    const { title, description, pubDate, tags } = p.entry.data
    return [
      '<item>',
      `<title>${xml(title)}</title>`,
      `<link>${url}</link>`,
      `<guid isPermaLink="true">${url}</guid>`,
      `<pubDate>${pubDate.toUTCString()}</pubDate>`,
      `<description>${xml(description)}</description>`,
      ...tags.map((t) => `<category>${xml(t)}</category>`),
      '</item>',
    ].join('')
  })
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${xml(title)}</title><link>${abs(localePath(locale, 'blog'))}</link><description>${xml(description)}</description><language>${locale}</language><atom:link href="${abs(`${localePath(locale)}rss.xml`)}" rel="self" type="application/rss+xml"/>${items.join('')}</channel></rss>`
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
