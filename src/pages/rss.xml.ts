import type { APIRoute } from 'astro'
import { getStrings } from '@/i18n/ui'
import { rssResponse } from '@/lib/blog'

export const GET: APIRoute = ({ site }) => {
  const t = getStrings('en')
  return rssResponse('en', site!, `${t.siteName} — ${t.blog.title}`, t.blog.description)
}
