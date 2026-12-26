import { type Locale, localePath } from '@/i18n/ui'

/** Open Graph image generator. Edit here to change template/theme for the whole site. */
const OG_ENDPOINT = 'https://www.xerobi.com/og/'
const OG_TEMPLATE = 'life-security'
export const OG_SIZE = { width: 1200, height: 630 }

const clip = (text: string, max: number) =>
  text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text

export function ogImage(title: string, description: string, theme: 'dark' | 'light' = 'dark') {
  const q = Object.entries({
    template: OG_TEMPLATE,
    title: clip(title, 90),
    description: clip(description, 160),
    theme,
  })
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
    .join('&')
  return `${OG_ENDPOINT}?${q}`
}

/** Open Graph locale codes (Facebook's supported list). */
export const ogLocale: Record<Locale, string> = { en: 'en_US', bn: 'bn_IN', ar: 'ar_AR' }

export interface Crumb {
  name: string
  /** Absolute URL. */
  url: string
}

export interface FaqItem {
  question: string
  answer: string
}

interface GraphInput {
  site: URL
  siteName: string
  siteDescription: string
  locale: Locale
  url: string
  title: string
  description: string
  image: string
  kind: 'home' | 'article' | 'page'
  published?: Date
  modified?: Date
  crumbs: Crumb[]
  faq?: FaqItem[]
  /** `fallback` pages are English text served under another locale. */
  contentLocale: Locale
}

/** schema.org graph: Organization, WebSite, WebPage/TechArticle, BreadcrumbList and optional FAQPage. */
export function jsonLd(i: GraphInput) {
  const origin = i.site.origin
  const org = `${origin}/#organization`
  const website = `${origin}/#website`
  const page = `${i.url}#webpage`
  const iso = (d?: Date) => d?.toISOString()

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': org,
      name: i.siteName,
      url: `${origin}/`,
      description: i.siteDescription,
      parentOrganization: {
        '@type': 'Organization',
        name: 'Xerobi Labs',
        url: 'https://xerobi.com',
      },
    },
    {
      '@type': 'WebSite',
      '@id': website,
      url: `${origin}${localePath(i.locale)}`,
      name: i.siteName,
      description: i.siteDescription,
      inLanguage: i.locale,
      publisher: { '@id': org },
    },
    {
      '@type': i.kind === 'article' ? 'TechArticle' : 'WebPage',
      '@id': page,
      url: i.url,
      name: i.title,
      headline: i.title,
      description: i.description,
      inLanguage: i.contentLocale,
      isPartOf: { '@id': website },
      publisher: { '@id': org },
      primaryImageOfPage: { '@type': 'ImageObject', url: i.image, ...OG_SIZE },
      image: i.image,
      ...(i.kind === 'article' && {
        author: { '@id': org },
        mainEntityOfPage: i.url,
        datePublished: iso(i.published ?? i.modified),
        dateModified: iso(i.modified ?? i.published),
      }),
      ...(i.crumbs.length > 1 && { breadcrumb: { '@id': `${i.url}#breadcrumb` } }),
      // Answer engines / voice assistants: the title and the opening paragraph are the quotable parts.
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['main h1', 'article > p:first-of-type'],
      },
    },
  ]

  if (i.crumbs.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${i.url}#breadcrumb`,
      itemListElement: i.crumbs.map((c, n) => ({
        '@type': 'ListItem',
        position: n + 1,
        name: c.name,
        item: c.url,
      })),
    })
  }

  if (i.faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${i.url}#faq`,
      url: i.url,
      inLanguage: i.contentLocale,
      mainEntity: i.faq.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    })
  }

  // `<` is escaped so content can never close the <script> tag.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(
    /</g,
    '\\u003c',
  )
}
