import type { APIRoute } from 'astro'

import { defaultLocale, getStrings, localePath, locales } from '@/i18n/ui'
import { getDocs } from '@/lib/docs'

// The whole site as one Markdown file, so a model can read everything in a single fetch.
export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => new URL(p, site).href
  const out = [`# ${getStrings(defaultLocale).siteName}`, '']

  for (const locale of locales) {
    for (const d of (await getDocs(locale)).filter((d) => !d.fallback)) {
      const { title, description, updatedDate } = d.entry.data
      const body = (d.entry.body ?? '')
        .replace(/^(import|export)\s.+$/gm, '') // MDX plumbing
        .replace(/\n{3,}/g, '\n\n')
        .trim()
      out.push(
        `# ${title}`,
        '',
        `URL: ${abs(localePath(locale, d.path))}`,
        `Language: ${locale}`,
        ...(updatedDate ? [`Updated: ${updatedDate.toISOString().slice(0, 10)}`] : []),
        '',
        `> ${description}`,
        '',
        body,
        '',
        '---',
        '',
      )
    }
  }
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
