import type { APIRoute } from 'astro'

import { defaultLocale, getStrings, localeMeta, localePath, locales } from '@/i18n/ui'
import { getPosts } from '@/lib/blog'
import { getDocs } from '@/lib/docs'

// https://llmstxt.org — a plain-Markdown map of the site for LLMs and answer engines.
export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => new URL(p, site).href
  const t = getStrings(defaultLocale)
  const out = [
    `# ${t.siteName}`,
    '',
    `> ${t.home.description}`,
    '',
    `Full text of every page: [llms-full.txt](${abs('llms-full.txt')})`,
    '',
  ]

  for (const locale of locales) {
    const docs = (await getDocs(locale)).filter((d) => !d.fallback)
    if (!docs.length) continue
    out.push(
      `## ${localeMeta[locale].label} (${locale})`,
      '',
      `- [${getStrings(locale).home.title}](${abs(localePath(locale))}): ${getStrings(locale).home.description}`,
    )
    for (const d of docs)
      out.push(
        `- [${d.entry.data.title}](${abs(localePath(locale, d.path))}): ${d.entry.data.description}`,
      )
    for (const p of (await getPosts(locale)).filter((p) => !p.fallback))
      out.push(
        `- [${p.entry.data.title}](${abs(localePath(locale, `blog/${p.slug}`))}): ${p.entry.data.description}`,
      )
    out.push('')
  }
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
