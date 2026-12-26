import { useCallback, useEffect, useRef, useState } from 'react'

import { HoverCard, HoverCardContent } from '@/components/ui/hover-card'

/**
 * Hover previews for internal links (like Privacy Guides' "instant previews"):
 * a plain link shows the whole target page, a `#hash` link shows just that section.
 * One host listens for the whole document, so article links stay plain <a> tags.
 */

type Preview = { title: string; html: string; section: boolean }

const OPEN_DELAY = 350
const HOLD_DELAY = 450 // touch: press and hold
const HOLD_SLOP = 10 // px of finger movement that still counts as a hold
const CLOSE_DELAY = 150
const pages = new Map<string, Promise<Document | null>>()

function loadPage(path: string): Promise<Document | null> {
  let page = pages.get(path)
  if (!page) {
    page = fetch(path, { headers: { Accept: 'text/html' } })
      .then((res) =>
        res.ok && (res.headers.get('content-type') ?? '').includes('text/html') ? res.text() : null,
      )
      .then((text) => (text ? new DOMParser().parseFromString(text, 'text/html') : null))
      .catch(() => null)
    pages.set(path, page)
  }
  return page
}

const levelOf = (el: Element) => (/^H[1-6]$/.test(el.tagName) ? Number(el.tagName[1]) : 0)

/** Turns a parsed page (or the live document) into preview markup. */
function extract(doc: Document, hash: string): Preview | null {
  const article = doc.querySelector('article.prose')
  if (!article) return null
  const pageTitle = doc.querySelector('main h1')?.textContent?.trim() ?? doc.title

  const box = document.createElement('div')
  let title = pageTitle
  let section = false

  const target = hash ? article.querySelector(`[id="${CSS.escape(hash)}"]`) : null
  if (target && levelOf(target)) {
    // heading + everything up to the next heading of the same or a higher level
    section = true
    title = target.textContent?.trim() ?? pageTitle
    const level = levelOf(target)
    let node: Element | null = target
    while (node) {
      box.appendChild(node.cloneNode(true))
      node = node.nextElementSibling
      if (node && levelOf(node) && levelOf(node) <= level) break
    }
  } else if (target) {
    box.appendChild(target.cloneNode(true))
    section = true
  } else {
    for (const child of Array.from(article.children)) box.appendChild(child.cloneNode(true))
  }

  // Clean the copy: no scripts, no copy-link buttons, no duplicate ids.
  box.querySelectorAll('script, style, [data-heading-link]').forEach((el) => {
    el.remove()
  })
  box.querySelectorAll('[id]').forEach((el) => {
    el.removeAttribute('id')
  })
  return { title, html: box.innerHTML, section }
}

function previewTarget(event: Event): HTMLAnchorElement | null {
  const el = (event.target as Element | null)?.closest?.(
    'article.prose a[href]',
  ) as HTMLAnchorElement | null
  if (
    !el ||
    el.target === '_blank' ||
    el.hasAttribute('download') ||
    el.dataset.noPreview !== undefined
  )
    return null
  const url = new URL(el.href, location.href)
  if (url.origin !== location.origin) return null
  if (url.pathname === location.pathname && !url.hash) return null // link to the page you're on
  return el
}

export function LinkPreview({ dir }: { dir: 'ltr' | 'rtl' }) {
  const [anchor, setAnchor] = useState<HTMLAnchorElement | null>(null)
  const [preview, setPreview] = useState<Preview | null>(null)
  const [open, setOpen] = useState(false)
  const openTimer = useRef<number>(0)
  const closeTimer = useRef<number>(0)
  const current = useRef<HTMLAnchorElement | null>(null)

  const close = useCallback(() => {
    window.clearTimeout(openTimer.current)
    window.clearTimeout(closeTimer.current)
    current.current = null
    setOpen(false)
  }, [])

  const scheduleClose = useCallback(() => {
    window.clearTimeout(openTimer.current)
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(close, CLOSE_DELAY)
  }, [close])

  const show = useCallback((link: HTMLAnchorElement, delay = OPEN_DELAY) => {
    window.clearTimeout(closeTimer.current)
    if (current.current === link) return
    window.clearTimeout(openTimer.current)
    current.current = link
    openTimer.current = window.setTimeout(async () => {
      const url = new URL(link.href, location.href)
      const same = url.pathname === location.pathname
      const doc = same ? document : await loadPage(url.pathname)
      if (current.current !== link) return // moved on while loading
      const result = doc && extract(doc, decodeURIComponent(url.hash.slice(1)))
      if (!result) return
      setPreview(result)
      setAnchor(link)
      setOpen(true)
    }, delay)
  }, [])

  useEffect(() => {
    const over = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return // touch taps should just navigate
      const link = previewTarget(e)
      if (link) show(link)
    }
    const out = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const link = (e.target as Element | null)?.closest?.('article.prose a[href]')
      if (link && link === current.current) scheduleClose()
    }
    const focus = (e: FocusEvent) => {
      if (!(e.target as Element).matches(':focus-visible')) return // keyboard only; a tap should just navigate
      const link = previewTarget(e)
      if (link) show(link)
    }

    // Touch has no hover: press and hold a link to preview it, tap to follow it as usual.
    let hold = 0
    let start = { x: 0, y: 0 }
    let held: HTMLAnchorElement | null = null
    const cancelHold = () => {
      window.clearTimeout(hold)
      hold = 0
    }
    const touchStart = (e: TouchEvent) => {
      const link = previewTarget(e)
      if (!link || e.touches.length !== 1) return
      start = { x: e.touches[0].clientX, y: e.touches[0].clientY }
      cancelHold()
      hold = window.setTimeout(() => {
        held = link
        show(link, 0)
      }, HOLD_DELAY)
    }
    const touchMove = (e: TouchEvent) => {
      const t = e.touches[0]
      if (t && Math.hypot(t.clientX - start.x, t.clientY - start.y) > HOLD_SLOP) cancelHold()
    }
    const click = (e: MouseEvent) => {
      if (held) {
        // the release after a long press must not follow the link or close the card
        e.preventDefault()
        e.stopPropagation()
        held = null
        return
      }
      close()
    }
    const contextMenu = (e: Event) => {
      if (hold || held) e.preventDefault() // no native link menu on top of the card
    }
    const blur = (e: FocusEvent) => {
      if (current.current && e.target === current.current) scheduleClose()
    }
    const key = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('pointerover', over)
    document.addEventListener('pointerout', out)
    document.addEventListener('focusin', focus)
    document.addEventListener('focusout', blur)
    document.addEventListener('keydown', key)
    document.addEventListener('astro:before-preparation', close)
    document.addEventListener('click', click, true)
    document.addEventListener('touchstart', touchStart, { passive: true })
    document.addEventListener('touchmove', touchMove, { passive: true })
    document.addEventListener('touchend', cancelHold)
    document.addEventListener('touchcancel', cancelHold)
    document.addEventListener('contextmenu', contextMenu)
    return () => {
      document.removeEventListener('pointerover', over)
      document.removeEventListener('pointerout', out)
      document.removeEventListener('focusin', focus)
      document.removeEventListener('focusout', blur)
      document.removeEventListener('keydown', key)
      document.removeEventListener('astro:before-preparation', close)
      document.removeEventListener('click', click, true)
      document.removeEventListener('touchstart', touchStart)
      document.removeEventListener('touchmove', touchMove)
      document.removeEventListener('touchend', cancelHold)
      document.removeEventListener('touchcancel', cancelHold)
      document.removeEventListener('contextmenu', contextMenu)
      cancelHold()
      window.clearTimeout(openTimer.current)
      window.clearTimeout(closeTimer.current)
    }
  }, [show, scheduleClose, close])

  return (
    <HoverCard
      open={open}
      onOpenChange={(next, details) => {
        if (next || details.reason === 'trigger-hover') return
        // releasing the finger on the link we just long-pressed is not an "outside" press
        const target = details.event?.target as Node | null
        if (details.reason === 'outside-press' && target && current.current?.contains(target))
          return
        close()
      }}
    >
      <HoverCardContent
        anchor={anchor}
        side="bottom"
        align="start"
        sideOffset={8}
        dir={dir}
        className="w-[min(30rem,calc(100vw-2rem))] px-0"
        onPointerEnter={() => window.clearTimeout(closeTimer.current)}
        onPointerLeave={scheduleClose}
      >
        {preview && (
          <div className="max-h-80 overflow-y-auto overscroll-contain p-4">
            {!preview.section && <p className="mb-2 text-base font-semibold">{preview.title}</p>}
            <div
              className="prose prose-sm max-w-none prose-headings:mt-0 prose-headings:text-base prose-p:my-2 prose-a:pointer-events-none"
              // Same-origin static pages from our own build, with scripts stripped above.
              // biome-ignore lint/security/noDangerouslySetInnerHtml: HTML is generated by our own build, not from user input
              dangerouslySetInnerHTML={{ __html: preview.html }}
            />
          </div>
        )}
      </HoverCardContent>
    </HoverCard>
  )
}
