/**
 * Wikipedia-style citations for Sätteri (works on the HTML tree, in .md and .mdx).
 *
 *   A claim [1]. Two sources [1, 2]. A range [3-5].
 *
 *   ## References
 *
 *   1. Author. "Title." https://example.org
 *
 * A marker becomes a citation only if the page has a numbered list under "References" (or "Sources") that
 * contains every number in it. Anything else, and text in code or links, is left exactly as written.
 */
export const HEADINGS = new Set([
  'references',
  'sources',
  'তথ্যসূত্র',
  'المراجع',
  'संदर्भ',
  'referencias',
  'références',
])
const MARKER = /\[(\d{1,3}(?:\s*[-–,]\s*\d{1,3})*)\]/g
const SKIP = new Set(['a', 'code', 'pre', 'script', 'style'])

const text = (value) => ({ type: 'text', value })
const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children })

function findList(node) {
  const children = node.children ?? []
  for (let i = 0; i < children.length; i++) {
    const child = children[i]
    if (child.type !== 'element' || child.tagName !== 'h2') continue
    const title = (child.children ?? [])
      .map((c) => c.value ?? '')
      .join('')
      .trim()
      .toLowerCase()
    if (!HEADINGS.has(title)) continue
    const next = children.slice(i + 1).find((c) => c.type === 'element')
    if (next?.tagName === 'ol') return next
  }
}

/** "1, 3-5" → [1, 3, 4, 5] */
const numbers = (spec) =>
  spec.split(',').flatMap((part) => {
    const [a, b = a] = part.split(/[-–]/).map(Number)
    return b >= a && b - a < 50 ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [NaN]
  })

/** 0 → a, 25 → z, 26 → aa */
const letter = (i) =>
  (i < 26 ? '' : letter(Math.floor(i / 26) - 1)) + String.fromCharCode(97 + (i % 26))

export const wikiReferences = () => ({
  name: 'wiki-references',
  before(root, ctx) {
    const list = findList(root)
    if (!list) return
    const items = list.children.filter((c) => c.type === 'element' && c.tagName === 'li')
    ctx.data.wikiRefs = { items, start: Number(list.properties?.start ?? 1), uses: new Map() }
  },
  text(node, ctx) {
    const refs = ctx.data.wikiRefs
    if (!refs || !node.value.includes('[')) return
    for (let p = ctx.parent(node); p; p = ctx.parent(p)) if (SKIP.has(p.tagName)) return

    const out = []
    let last = 0
    for (const match of node.value.matchAll(MARKER)) {
      const cited = numbers(match[1])
      if (!cited.every((n) => refs.items[n - refs.start])) continue
      out.push(text(node.value.slice(0, match.index).slice(last).replace(/ $/, '')))
      for (const n of cited) {
        const uses = refs.uses.get(n) ?? []
        const id = `cite-${n}-${uses.length + 1}`
        refs.uses.set(n, [...uses, id])
        out.push(
          el('sup', { className: ['cite'], id, dataPagefindIgnore: '' }, [
            el('a', { href: `#ref-${n}` }, [text(`[${n}]`)]),
          ]),
        )
      }
      last = match.index + match[0].length
    }
    if (!out.length) return
    out.push(text(node.value.slice(last)))
    ctx.replaceNode(node, out)
  },
  after(_root, ctx) {
    const refs = ctx.data.wikiRefs
    if (!refs) return
    refs.items.forEach((item, i) => {
      const n = i + refs.start
      const uses = refs.uses.get(n)
      ctx.setProperty(item, 'id', `ref-${n}`)
      if (!uses) return
      const links =
        uses.length === 1
          ? [el('a', { href: `#${uses[0]}`, ariaLabel: 'Back to the text' }, [text('^')])]
          : [
              text('^ '),
              ...uses.map((id, u) =>
                el('a', { href: `#${id}`, ariaLabel: `Back to citation ${u + 1}` }, [
                  text(letter(u)),
                ]),
              ),
            ]
      ctx.prependChild(
        item,
        el('span', { className: ['cite-back'], dataPagefindIgnore: '' }, [...links, text(' ')]),
      )
    })
  },
})
