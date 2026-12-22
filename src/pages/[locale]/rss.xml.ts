import type { APIRoute } from 'astro'
import { getStrings, locales, type Locale } from '@/i18n/ui'
import { rssResponse } from '@/lib/blog'

export function getStaticPaths() {
  return locales.filter((l) => l !== 'en').map((locale) => ({ params: { locale } }))
}

export const GET: APIRoute = ({ params, site }) => {
  const locale = params.locale as Locale
  const t = getStrings(locale)
  return rssResponse(locale, site!, `${t.siteName} — ${t.blog.title}`, t.blog.description)
}
