import * as React from 'react'

import { CaretLeftIcon, CaretRightIcon, HouseIcon } from '@phosphor-icons/react'
import { Button } from '@xerobi/ui/button'
import { cn } from 'cn'

import { docIcons, NavNodes } from '@/components/DocsNav'
import { DirectionProvider } from '@/components/ui/direction'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import type { NavGroup } from '@/lib/docs'
import { must } from '@/lib/must'

export interface HomeLink {
  label: string
  href: string
  active: boolean
}

interface Props {
  dir: 'ltr' | 'rtl'
  siteName: string
  home: HomeLink
  /** Every topic with its pages. */
  groups: NavGroup[]
  /** Topic of the page being viewed; the menu opens straight into it. */
  currentSection?: string
  labels: { open: string; description: string; primary: string; back: string }
}

const row =
  'flex min-h-12 w-full items-center gap-3 rounded-lg px-3 text-start transition-colors outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50'

/**
 * Drill-down drawer for screens below `lg`. Level 1 lists the topics; tapping one slides in level 2 with
 * that topic's pages and a back button. Opens directly on the current topic.
 */
export function MobileNav({ dir, siteName, home, groups, currentSection, labels }: Props) {
  const [open, setOpen] = React.useState(false)
  const [view, setView] = React.useState<string | null>(currentSection ?? null) // null = topic list
  const [panelId, setPanelId] = React.useState<string | undefined>(currentSection ?? groups[0]?.id)
  const backRef = React.useRef<HTMLButtonElement>(null)
  const rowRefs = React.useRef(new Map<string, HTMLButtonElement>())

  const group = groups.find((g) => g.id === panelId) ?? groups[0]

  const onOpenChange = (next: boolean) => {
    setOpen(next)
    if (next) {
      setView(currentSection ?? null)
      setPanelId(currentSection ?? groups[0]?.id)
    }
  }
  // Opened by the "Topics" tab in the bottom bar.
  React.useEffect(() => {
    const show = () => onOpenChange(true)
    window.addEventListener('ls:open-topics', show)
    return () => window.removeEventListener('ls:open-topics', show)
  })

  const drill = (id: string) => {
    setPanelId(id)
    setView(id)
    requestAnimationFrame(() => backRef.current?.focus({ preventScroll: true }))
  }
  const back = () => {
    setView(null)
    requestAnimationFrame(() =>
      (panelId ? rowRefs.current.get(panelId) : undefined)?.focus({ preventScroll: true }),
    )
  }

  const drilled = view !== null
  const shift = dir === 'rtl' ? 'translate-x-1/2' : '-translate-x-1/2'

  return (
    <DirectionProvider direction={dir}>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="bottom" className="h-[80dvh]! gap-0 rounded-t-2xl p-0 lg:hidden">
          <SheetHeader className="border-b p-4 pe-14">
            <SheetTitle>{siteName}</SheetTitle>
            <SheetDescription className="sr-only">{labels.description}</SheetDescription>
          </SheetHeader>

          <div className="relative min-h-0 flex-1 overflow-hidden">
            <div
              className={cn(
                'flex h-full w-[200%] transition-transform duration-300 ease-out motion-reduce:transition-none',
                drilled && shift,
              )}
            >
              {/* Level 1: topics */}
              <nav
                aria-label={labels.primary}
                inert={drilled}
                className="h-full w-1/2 overflow-y-auto overscroll-contain p-3"
              >
                <ul className="grid gap-1">
                  <li>
                    <a
                      href={home.href}
                      aria-current={home.active ? 'page' : undefined}
                      className={cn(
                        row,
                        'font-medium',
                        home.active && 'bg-accent text-sidebar-primary',
                      )}
                    >
                      <HouseIcon
                        className="size-4 shrink-0"
                        weight={home.active ? 'fill' : 'regular'}
                        aria-hidden
                      />
                      {home.label}
                    </a>
                  </li>
                  {groups.map((g) => (
                    <li key={g.id}>
                      <button
                        type="button"
                        ref={(el) => {
                          if (el) rowRefs.current.set(g.id, el)
                          else rowRefs.current.delete(g.id)
                        }}
                        onClick={() => drill(g.id)}
                        className={cn(
                          row,
                          'justify-between font-medium',
                          g.id === currentSection && 'text-sidebar-primary',
                        )}
                      >
                        {g.icon &&
                          docIcons[g.icon] &&
                          (() => {
                            const GroupIcon = docIcons[must(g.icon)]
                            return <GroupIcon className="size-4 shrink-0" aria-hidden />
                          })()}
                        <span className="min-w-0 flex-1 truncate">{g.label}</span>
                        <CaretRightIcon
                          className="size-4 shrink-0 text-muted-foreground rtl:rotate-180"
                          aria-hidden
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Level 2: pages of the chosen topic */}
              <nav
                aria-label={group?.label}
                inert={!drilled}
                className="h-full w-1/2 overflow-y-auto overscroll-contain p-3"
              >
                <Button
                  ref={backRef}
                  variant="ghost"
                  onClick={back}
                  className="-ms-1 mb-1 h-11 gap-1 px-2 text-muted-foreground"
                >
                  <CaretLeftIcon className="rtl:rotate-180" aria-hidden />
                  {labels.back}
                </Button>
                <h2 className="px-3 pt-1 pb-2 font-semibold">{group?.label}</h2>
                {group && <NavNodes nodes={group.items} touch />}
              </nav>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </DirectionProvider>
  )
}
