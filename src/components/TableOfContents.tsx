import * as React from 'react'
import { CaretDownIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import type { TocHeading } from '@/lib/docs'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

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
    const elements = items.map((i) => document.getElementById(i.slug)).filter((el): el is HTMLElement => !!el)
    if (!elements.length) return
    let frame = 0
    update.current = () => {
      frame = 0
      if (locked.current) return
      const threshold = Math.max(96, window.innerHeight * 0.3)
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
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
        return { top: li.offsetTop, bottom: li.offsetTop + li.offsetHeight, x: lineX(items[i].depth) }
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
      <path d={path} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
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
            style={{ color: THUMB_COLOR, clipPath: thumb ? `inset(${thumb.top}px 0 ${geo.height - thumb.bottom}px 0)` : 'inset(0 0 100% 0)' }}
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

function ProgressRing({ value }: { value: number }) {
  const r = 7
  const c = 2 * Math.PI * r
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className="shrink-0 -rotate-90">
      <circle cx="9" cy="9" r={r} stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
      <circle
        cx="9"
        cy="9"
        r={r}
        stroke="var(--sidebar-primary)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - value)}
        style={{ transition: 'stroke-dashoffset 150ms linear' }}
      />
    </svg>
  )
}

interface Props {
  items: TocHeading[]
  title: string
  /** `sidebar`: sticky desktop column. `bar`: Fumadocs-style sticky bar with a dropdown, for small screens. */
  variant: 'sidebar' | 'bar'
}

export function TableOfContents({ items, title, variant }: Props) {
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

  if (!items.length) return null

  if (variant === 'bar') {
    // Like Fumadocs: "On this page" until you scroll, then the heading you are reading.
    const current = progress > 0.005 ? items.find((i) => i.slug === active)?.text : undefined
    return (
      <div ref={rootRef} className="relative border-b bg-background/95 backdrop-blur">
        <Collapsible open={open} onOpenChange={setOpen}>
          <CollapsibleTrigger
            render={
              <button
                type="button"
                className="group/toc flex h-11 w-full items-center gap-3 px-4 text-sm text-muted-foreground outline-none focus-visible:bg-muted sm:px-6 data-[panel-open]:text-foreground"
              />
            }
          >
            <ProgressRing value={progress} />
            <span className={cn('min-w-0 flex-1 truncate text-start', current && 'font-medium text-foreground')}>{current ?? title}</span>
            <CaretDownIcon className="size-4 shrink-0 transition-transform group-data-[panel-open]/toc:rotate-180 motion-reduce:transition-none" aria-hidden />
          </CollapsibleTrigger>
          <CollapsibleContent className="absolute inset-x-0 top-full z-10 max-h-[min(55dvh,26rem)] overflow-y-auto overscroll-contain border-b bg-background px-5 pt-1 pb-3 shadow-lg sm:px-7">
            <TocList items={items} active={active} onSelect={select} onNavigate={() => setOpen(false)} />
          </CollapsibleContent>
        </Collapsible>
      </div>
    )
  }

  return (
    <nav aria-label={title} className="grid gap-3">
      <h2 className="text-xs font-semibold tracking-widest text-muted-foreground uppercase" style={{ textTransform: 'uppercase' }}>
        {title}
      </h2>
      <TocList items={items} active={active} onSelect={select} />
    </nav>
  )
}