import type { APIRoute } from 'astro'

import { getStrings } from '@/i18n/ui'
import { rssResponse } from '@/lib/blog'
import { must } from '@/lib/must'

export const GET: APIRoute = ({ site }) => {
  const t = getStrings('en')
  return rssResponse('en', must(site), `${t.siteName} — ${t.blog.title}`, t.blog.description)
}
