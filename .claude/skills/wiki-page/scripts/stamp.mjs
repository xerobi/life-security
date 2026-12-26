// Records that a page was reviewed, or which English text a translation was made from.
// Usage: node stamp.mjs review content/en/x/y.mdx --by "Name"   (people only, never an AI)
//        node stamp.mjs translation content/bn/x/y.mdx
import { readFileSync, writeFileSync } from 'node:fs'

import { contentHash } from '../../../../src/lib/content-hash.mjs'

const [kind, file, flag, name] = process.argv.slice(2)
const FRONT = /^---\n([\s\S]*?)\n---\n/
const parse = (path) => {
  const source = readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
  const match = FRONT.exec(source)
  if (!match) throw new Error(`${path} has no front matter`)
  return { front: match[1], body: source.slice(match[0].length) }
}

if (!(kind === 'review' && flag === '--by' && name) && kind !== 'translation')
  throw new Error('Usage: stamp.mjs review <file> --by "Name" | stamp.mjs translation <file>')

const { front, body } = parse(file)
let key = 'review'
let value
if (kind === 'review') {
  const date = new Date().toISOString().slice(0, 10)
  value = `{ date: ${date}, by: ${JSON.stringify(name)}, hash: "${contentHash(body)}" }`
} else {
  const english = file.replace(/content[\\/][^\\/]+[\\/]/, 'content/en/')
  if (english === file) throw new Error('This is the English page, not a translation')
  key = 'sourceHash'
  value = `"${contentHash(parse(english).body)}"`
}
const kept = front.split('\n').filter((line) => !line.startsWith(`${key}:`))
writeFileSync(file, `---\n${[...kept, `${key}: ${value}`].join('\n')}\n---\n${body}`)
console.log(`${file}: ${key} recorded`)
