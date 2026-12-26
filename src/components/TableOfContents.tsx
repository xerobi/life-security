import * as React from 'react'

import { ArrowUpIcon, ListBulletsIcon } from '@phosphor-icons/react'
import { cn } from 'cn'

import type { TocHeading } from '@/lib/docs'

/** x position of the track line for each heading depth; h3 steps inward. */
const lineX = (depth: number) => (depth >= 3 ? 9 : 1)
/** Half-height of the smooth S-curve drawn where the line steps in or out. */
const BEND = 10
/** Text indent per depth (px). Inline on purpose: it must always clear the track line. */
const indent = (depth: number) => (depth >= 3 ? 24 : 16)
const TRACK_COLOR = 'color-mix(in oklab, var(--foreground) 15%, transparent)'
const THUMB_COLOR = 'var(--sidebar-primary)'
const SVG_WIDTH = 12

/**
 * Scroll-spy. A heading becomes active as soon as it enters the upper part of the viewport (30% of its height),
 * so the highlighted item is the section you are actually reading, not the one above it.
 * `select` makes a clicked item active immediately and pauses the spy until the scroll settles; otherwise a
 * heading near the bottom of the page (which can never reach the threshold) would lose to its predecessor.
 */
function useActiveHeading(items: TocHeading[]) {
  const [active, setActive] = React.useState<string | null>(items[0]?.slug ?? null)
  const locked = React.useRef(false)
  const update = React.useRef<() => void>(() => {})

  React.useEffect(() => {
    const elements = items
      .map((i) => document.getElementById(i.slug))
      .filter((el): el is HTMLElement => !!el)
    if (!elements.length) return
    let frame = 0
    update.current = () => {
      frame = 0
      if (locked.current) return
      const threshold = Math.max(96, window.innerHeight * 0.3)
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let current = elements[0]
      if (atBottom) current = elements[elements.length - 1]
      else for (const el of elements) if (el.getBoundingClientRect().top <= threshold) current = el
      setActive(current.id)
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(update.current)
    }
    update.current()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [items])

  const select = React.useCallback((slug: string) => {
    setActive(slug)
    locked.current = true
    let timer = 0
    const release = () => {
      window.removeEventListener('scrollend', release)
      clearTimeout(timer)
      locked.current = false
      update.current()
    }
    window.addEventListener('scrollend', release, { once: true })
    timer = window.setTimeout(release, 1200) // fallback: no scroll happens, or `scrollend` is unsupported
  }, [])

  return { active, select }
}

interface Row {
  top: number
  bottom: number
  x: number
}

function TocList({
  items,
  active,
  onSelect,
  onNavigate,
}: {
  items: TocHeading[]
  active: string | null
  onSelect: (slug: string) => void
  onNavigate?: () => void
}) {
  const listRef = React.useRef<HTMLUListElement>(null)
  const [geo, setGeo] = React.useState<{ height: number; rows: Row[] } | null>(null)
  const [animate, setAnimate] = React.useState(false)

  // Measure every row so the SVG track follows wrapping text in any language.
  React.useEffect(() => {
    const list = listRef.current
    if (!list) return
    const measure = () => {
      // Only the <li> rows: the list also holds the two absolutely positioned track layers.
      const rows = Array.from(list.querySelectorAll<HTMLElement>(':scope > li')).map((li, i) => {
        return {
          top: li.offsetTop,
          bottom: li.offsetTop + li.offsetHeight,
          x: lineX(items[i].depth),
        }
      })
      setGeo({ height: list.offsetHeight, rows })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    document.fonts?.ready.then(measure)
    return () => observer.disconnect()
  }, [items])

  // Enable the slide transition only after the first position is painted, so it doesn't fly in from 0.
  React.useEffect(() => {
    if (!geo || animate) return
    const frame = requestAnimationFrame(() => setAnimate(true))
    return () => cancelAnimationFrame(frame)
  }, [geo, animate])

  const { path, thumb } = React.useMemo(() => {
    if (!geo) return { path: '', thumb: null }
    const { rows } = geo
    // One continuous path. Each vertical run stops exactly where the next S-curve begins (never overshoots and
    // doubles back), and the curve leaves/arrives vertically so it joins both runs without a corner.
    let d = ''
    rows.forEach((row, i) => {
      if (i === 0) d += `M${row.x} ${row.top}`
      const next = rows[i + 1]
      if (next && next.x !== row.x) {
        d += ` L${row.x} ${next.top - BEND} C${row.x} ${next.top} ${next.x} ${next.top} ${next.x} ${next.top + BEND}`
      } else d += ` L${row.x} ${row.bottom}`
    })
    const a = items.findIndex((i) => i.slug === active)
    const row = rows[a]
    if (!row) return { path: d, thumb: null }
    const top = row.top - (a > 0 && rows[a - 1].x !== row.x ? BEND : 0)
    const bottom = row.bottom + (a < rows.length - 1 && rows[a + 1].x !== row.x ? BEND : 0)
    return { path: d, thumb: { top, bottom } }
  }, [geo, items, active])

  const track = (
    <svg
      aria-hidden="true"
      width={SVG_WIDTH}
      height={geo?.height ?? 0}
      viewBox={`0 0 ${SVG_WIDTH} ${geo?.height ?? 0}`}
      fill="none"
      className="absolute start-0 top-0 overflow-visible rtl:-scale-x-100"
    >
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )

  return (
    <ul ref={listRef} className="relative">
      {geo && (
        <>
          <div className="pointer-events-none absolute inset-0" style={{ color: TRACK_COLOR }}>
            {track}
          </div>
          {/* Highlighted segment: the same path, revealed through a clip that slides to the active row. */}
          <div
            className={cn(
              'pointer-events-none absolute inset-0 motion-reduce:transition-none',
              animate && 'transition-[clip-path] duration-300 ease-out',
            )}
            style={{
              color: THUMB_COLOR,
              clipPath: thumb
                ? `inset(${thumb.top}px 0 ${geo.height - thumb.bottom}px 0)`
                : 'inset(0 0 100% 0)',
            }}
          >
            {track}
          </div>
        </>
      )}
      {items.map((item) => (
        <li key={item.slug}>
          <a
            href={`#${item.slug}`}
            style={{ paddingInlineStart: indent(item.depth) }}
            onClick={() => {
              onSelect(item.slug)
              onNavigate?.()
            }}
            aria-current={active === item.slug ? 'location' : undefined}
            className={cn(
              'block py-2 text-sm leading-snug text-muted-foreground transition-colors duration-300 outline-none hover:text-foreground focus-visible:text-foreground focus-visible:underline',
              active === item.slug && 'text-sidebar-primary hover:text-sidebar-primary',
            )}
          >
            {item.text}
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Reading progress of the page, 0–1. */
function useScrollProgress() {
  const [progress, setProgress] = React.useState(0)
  React.useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
  return progress
}

const TOP_LABEL: Record<string, string> = {
  en: 'Back to top',
  bn: 'উপরে যান',
  'zh-Hans': '回到顶部',
  hi: 'ऊपर जाएँ',
  es: 'Volver arriba',
  ar: 'العودة إلى الأعلى',
  fr: 'Haut de page',
  ru: 'Наверх',
  pt: 'Voltar ao topo',
  ur: 'اوپر جائیں',
  id: 'Kembali ke atas',
}
const FAB =
  'grid size-11 cursor-pointer place-items-center rounded-full border bg-background text-foreground shadow-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50'

interface Props {
  items: TocHeading[]
  title: string
  /** `sidebar`: sticky desktop column. `fab`: floating contents and back-to-top buttons. */
  variant: 'sidebar' | 'fab'
  lang?: string
}

export function TableOfContents({ items, title, variant, lang = 'en' }: Props) {
  const { active, select } = useActiveHeading(items)
  const progress = useScrollProgress()
  const [open, setOpen] = React.useState(false)
  const rootRef = React.useRef<HTMLDivElement>(null)

  // Close the dropdown on outside tap or Escape.
  React.useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (variant === 'fab') {
    const topLabel = TOP_LABEL[lang] ?? TOP_LABEL.en
    const toTop = () =>
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      })
    return (
      <>
        {/* Desktop: reading progress along the top edge. */}
        <div
          aria-hidden
          className="pointer-events-none fixed start-0 top-0 z-50 hidden h-0.5 bg-sidebar-primary lg:block"
          style={{ width: `${progress * 100}%` }}
        />
        <div
          ref={rootRef}
          data-pagefind-ignore
          className="fixed end-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-30 flex flex-col items-end gap-3 lg:bottom-6"
        >
          {items.length > 0 && (
            <div className="relative xl:hidden">
              {open && (
                <nav
                  aria-label={title}
                  className="absolute end-0 bottom-full mb-2 max-h-[60dvh] w-[min(19rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-2xl border bg-popover p-2 shadow-xl"
                >
                  <ul>
                    {items.map((item) => (
                      <li key={item.slug}>
                        <a
                          href={`#${item.slug}`}
                          onClick={() => {
                            select(item.slug)
                            setOpen(false)
                          }}
                          aria-current={active === item.slug ? 'location' : undefined}
                          style={{ paddingInlineStart: item.depth >= 3 ? 24 : 12 }}
                          className={cn(
                            'block rounded-lg py-2 pe-3 text-sm font-medium leading-snug text-muted-foreground hover:bg-muted',
                            active === item.slug && 'text-sidebar-primary',
                          )}
                        >
                          {item.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              <button
                type="button"
                className={cn(FAB, 'relative')}
                aria-label={title}
                title={title}
                aria-expanded={open}
                onClick={() => setOpen(!open)}
              >
                <ListBulletsIcon className="size-5" aria-hidden />
                {/* Reading progress around the edge. */}
                <svg
                  aria-hidden
                  viewBox="0 0 44 44"
                  fill="none"
                  className="pointer-events-none absolute -inset-px size-11 -rotate-90"
                >
                  <circle
                    cx="22"
                    cy="22"
                    r="20.75"
                    pathLength="1"
                    stroke="var(--sidebar-primary)"
                    strokeWidth="2.5"
                    strokeDasharray="1"
                    strokeDashoffset={1 - progress}
                  />
                </svg>
              </button>
            </div>
          )}
          {/* Kept in the layout while hidden, so the contents button never jumps. */}
          <button
            type="button"
            className={cn(FAB, progress < 0.05 && 'invisible')}
            aria-label={topLabel}
            title={topLabel}
            onClick={toTop}
          >
            <ArrowUpIcon className="size-5" aria-hidden />
          </button>
        </div>
      </>
    )
  }

  if (!items.length) return null

  return (
    <nav aria-label={title} className="grid gap-3">
      <h2
        className="text-xs font-semibold tracking-widest text-muted-foreground uppercase"
        style={{ textTransform: 'uppercase' }}
      >
        {title}
      </h2>
      <TocList items={items} active={active} onSelect={select} />
    </nav>
  )
}
