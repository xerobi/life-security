import type { APIRoute } from 'astro'

// AI search / answer / training crawlers are welcomed explicitly: this is public reference content that
// should be quotable. Remove a name from the list below to opt that crawler out.
const AI_CRAWLERS = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-SearchBot',
    'Claude-User',
    'PerplexityBot',
    'Perplexity-User',
    'Google-Extended',
    'Applebot-Extended',
    'CCBot',
    'Bytespider',
    'Amazonbot',
    'meta-externalagent',
    'DuckAssistBot',
    'cohere-ai',
    'MistralAI-User',
]

// Generated at build time from `site` (SITE_URL), so every URL is absolute and correct.
export const GET: APIRoute = ({ site }) => {
    const abs = (p: string) => new URL(p, site).href
    const body = [
        'User-agent: *',
        'Allow: /',
        '',
        ...AI_CRAWLERS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
        `Sitemap: ${abs('sitemap-index.xml')}`,
        `# LLM-friendly index: ${abs('llms.txt')}`,
        '',
    ].join('\n')
    return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}