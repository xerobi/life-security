import type { APIRoute } from 'astro'

import { getStrings, type Locale, locales } from '@/i18n/ui'
import { rssResponse } from '@/lib/blog'
import { must } from '@/lib/must'

export function getStaticPaths() {
  return locales.filter((l) => l !== 'en').map((locale) => ({ params: { locale } }))
}

export const GET: APIRoute = ({ params, site }) => {
  const locale = params.locale as Locale
  const t = getStrings(locale)
  return rssResponse(locale, must(site), `${t.siteName} — ${t.blog.title}`, t.blog.description)
}
