// Gives every content page a permanent 6-character code (a-z, 0-9). Existing codes are never changed: commit the JSON file.
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'

const out = 'src/data/share-links.json'
const links = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : {} // code → page path
const known = new Set(Object.values(links))
const pages = readdirSync('content', { recursive: true })
  .map((f) => f.replace(/\\/g, '/'))
  .filter((f) => /\.mdx?$/.test(f))
  .map((f) =>
    f
      .replace(/^[^/]+\//, '')
      .replace(/\.mdx?$/, '')
      .replace(/\/index$/, ''),
  )
const SIZE = 36 ** 6
const toCode = (n) => n.toString(36).padStart(6, '0')
let added = 0
for (const page of [...new Set(pages)].sort()) {
  if (page === 'index' || page.includes(' ') || known.has(page)) continue
  let n = createHash('sha256').update(page).digest().readUIntBE(0, 6) % SIZE
  while (links[toCode(n)]) n = (n + 1) % SIZE
  links[toCode(n)] = page
  added++
}
if (added) writeFileSync(out, `${JSON.stringify(links, null, 2)}\n`)
console.log(`[share-links] ${added} new`)
