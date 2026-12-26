// Mechanical checks for wiki rules. It cannot judge whether a source supports a claim.
// Usage: node .claude/skills/wiki-page/scripts/check-wiki.mjs [content/en/section/page.mdx ...]
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { posix } from 'node:path'

const all = readdirSync('content', { recursive: true })
  .map((f) => f.replaceAll('\\', '/'))
  .filter((f) => /\.mdx?$/.test(f))
  .map((f) => `content/${f}`)
const targets = process.argv.length > 2 ? process.argv.slice(2) : all
const english = all.filter((f) => f.startsWith('content/en/'))

const url = (f) =>
  `/${f
    .replace(/^content\/[^/]+\//, '')
    .replace(/\.mdx?$/, '')
    .replace(/(^|\/)index$/, '')}/`.replace('//', '/')
const pages = new Set(english.map(url))

const read = (f) => readFileSync(f, 'utf8').replaceAll('\r\n', '\n')
const body = (s) => s.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/```[\s\S]*?```/g, '')
const REFS = /^## (References|Sources|তথ্যসূত্র|المراجع|संदर्भ|Referencias|Références)[ \t]*$/im
const sentences = (s) =>
  body(s)
    .split(REFS)[0]
    .replace(/<[^>]+>/g, '\n')
    .split(/(?<=[.!?])\s+|\n+/)
    .map((x) =>
      x
        .replace(/\[[\d,\s–-]+\]|[*_`#>|]/g, '')
        .trim()
        .toLowerCase(),
    )
    .filter((x) => x.split(/\s+/).length >= 9)

const seen = new Map()
for (const f of english)
  for (const s of new Set(sentences(read(f)))) seen.set(s, [...(seen.get(s) ?? []), f])

const errors = []
for (const f of targets) {
  const fail = (m) => errors.push(`${f}: ${m}`)
  const source = read(f)
  const text = body(source)
  const master = f.replace(/^content\/[^/]+\//, 'content/en/')
  if (!existsSync(master)) fail('no English master page')

  if (!/(^|\/)index\.mdx?$/.test(f) && !text.includes('<InfoBox')) fail('no InfoBox')

  const match = REFS.exec(text)
  if (!match) fail('no References section')
  else {
    const prose = text.slice(0, match.index)
    const list = text.slice(match.index).match(/^\d+\. .*$/gm) ?? []
    const cited = new Set()
    for (const [, spec] of prose.matchAll(/\[(\d{1,3}(?:\s*[-–,]\s*\d{1,3})*)\](?!\()/g))
      for (const part of spec.split(',')) {
        const [a, b = a] = part.split(/[-–]/).map(Number)
        for (let n = a; n <= b; n++) cited.add(n)
      }
    for (const n of cited) if (n < 1 || n > list.length) fail(`citation [${n}] has no reference`)
    list.forEach((item, i) => {
      if (!cited.has(i + 1)) fail(`reference ${i + 1} is never cited`)
      if (!/https?:\/\/|doi:|ISBN/i.test(item)) fail(`reference ${i + 1} has no URL, DOI or ISBN`)
    })
  }

  for (const [, href] of text.matchAll(/\]\(([^)\s]+)[^)]*\)/g)) {
    if (/^(https?:|mailto:|tel:|#)/.test(href)) continue
    const path = href.split('#')[0]
    const absolute = path.replace(/^\/(ar|bn|es|fr|hi|id|pt|ru|ur|zh-hans)(?=\/)/, '')
    const resolved = posix.resolve(url(f), absolute).replace(/\/?$/, '/')
    // Non-English URLs carry a locale prefix, which resolves the same way for relative links.
    if (!pages.has(resolved)) fail(`broken or non-page link: ${href}`)
  }

  if (f.startsWith('content/en/'))
    for (const s of new Set(sentences(source))) {
      const others = (seen.get(s) ?? []).filter((o) => o !== f)
      if (others.length) fail(`sentence repeated in ${others[0]}: "${s.slice(0, 70)}…"`)
    }
}

console.log(errors.join('\n'))
console.log(`${targets.length} pages checked, ${errors.length} problems`)
process.exitCode = errors.length ? 1 : 0
