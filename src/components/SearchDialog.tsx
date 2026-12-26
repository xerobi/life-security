import * as React from 'react'

import {
  ArrowElbowDownLeftIcon,
  FileTextIcon,
  FireIcon,
  MagnifyingGlassIcon,
} from '@phosphor-icons/react'
import { Button } from '@xerobi/ui/button'
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@xerobi/ui/command'
import { DirectionProvider } from '@xerobi/ui/direction'
import { Kbd } from '@xerobi/ui/kbd'
import { Tooltip, TooltipContent, TooltipTrigger } from '@xerobi/ui/tooltip'

type Result = { url: string; excerpt: string; meta: { title: string; section?: string } }

// The index is written by `pagefind` after `astro build`, so it is loaded at run time, one per language.
type Pagefind = {
  options: (options: Record<string, unknown>) => Promise<void>
  init: () => Promise<void>
  destroy: () => Promise<void>
  search: (query: string) => Promise<{ results: { data: () => Promise<Result> }[] }>
}
let engine: Pagefind | undefined
let engineLang = ''
async function loadPagefind() {
  const path = '/pagefind/pagefind.js'
  engine ??= (await import(/* @vite-ignore */ path)) as Pagefind
  const lang = document.documentElement.lang
  if (lang !== engineLang) {
    if (engineLang) await engine.destroy()
    await engine.init()
    engineLang = lang
  }
  return engine
}

const itemClass = 'cursor-pointer gap-3 px-3 py-2.5 [&>svg:last-child]:hidden'

interface Props {
  popular: { href: string; title: string; section: string }[]
  hints: { hot: string; move: string; open: string; close: string }
  dir: 'ltr' | 'rtl'
  labels: {
    search: string
    title: string
    description: string
    placeholder: string
    empty: string
    pages: string
  }
}

export function SearchDialog({ dir, labels, popular, hints }: Props) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState('')
  const [results, setResults] = React.useState<Result[]>([])
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'done' | 'error'>('idle')

  React.useEffect(() => {
    let stale = false
    setResults([])
    if (!query.trim()) return setStatus('idle')
    setStatus('loading')
    const timer = setTimeout(async () => {
      try {
        const pagefind = await loadPagefind()
        const found = await pagefind.search(query)
        const data = await Promise.all(found.results.slice(0, 10).map((r) => r.data()))
        if (stale) return
        setResults(data)
        setStatus('done')
      } catch {
        if (!stale) setStatus('error')
      }
    }, 200)
    return () => {
      stale = true
      clearTimeout(timer)
    }
  }, [query])

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener('keydown', onKey)
    const show = () => setOpen(true)
    window.addEventListener('ls:open-search', show)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('ls:open-search', show)
    }
  }, [])

  const go = async (href: string) => {
    setOpen(false)
    try {
      const { navigate } = await import('astro:transitions/client')
      navigate(href)
    } catch {
      location.assign(href)
    }
  }

  return (
    <DirectionProvider direction={dir}>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label={labels.search}
              onClick={() => setOpen(true)}
            >
              <MagnifyingGlassIcon />
            </Button>
          }
        />
        <TooltipContent>
          <Kbd className="hidden sm:inline-flex" dir="ltr">
            Ctrl K
          </Kbd>
        </TooltipContent>
      </Tooltip>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title={labels.title}
        description={labels.description}
        className="top-[12dvh] sm:max-w-xl"
      >
        <Command shouldFilter={false} loop className="p-0">
          <div className="border-b p-2 [&_[data-slot=command-input-wrapper]]:p-0 [&_[data-slot=input-group]]:h-10! [&_input]:text-base">
            <CommandInput placeholder={labels.placeholder} value={query} onValueChange={setQuery} />
          </div>
          <CommandList className="max-h-[min(26rem,60dvh)] p-2">
            {status === 'idle' && (
              <CommandGroup heading={hints.hot}>
                {popular.map((p) => (
                  <CommandItem
                    key={p.href}
                    value={p.href}
                    onSelect={() => go(p.href)}
                    className={itemClass}
                  >
                    <FireIcon className="text-muted-foreground" />
                    <span className="min-w-0 flex-1 truncate">{p.title}</span>
                    <span className="shrink-0 text-xs text-muted-foreground">{p.section}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            {status === 'done' && <CommandEmpty>{labels.empty}</CommandEmpty>}
            {status === 'loading' && <p className="p-4 text-sm text-muted-foreground">…</p>}
            {status === 'error' && (
              <p className="p-4 text-sm text-muted-foreground">
                Search is unavailable. In development, run “bun run preview”.
              </p>
            )}
            {results.length > 0 && (
              <CommandGroup heading={labels.pages}>
                {results.map((r) => (
                  <CommandItem
                    key={r.url}
                    value={r.url}
                    onSelect={() => go(r.url)}
                    className={itemClass}
                  >
                    <FileTextIcon className="mt-0.5 self-start text-muted-foreground" />
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="truncate font-medium">{r.meta.title}</span>
                      <span
                        className="line-clamp-2 text-xs text-muted-foreground [&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-foreground"
                        // biome-ignore lint/security/noDangerouslySetInnerHtml: HTML is generated by our own build, not from user input
                        dangerouslySetInnerHTML={{ __html: r.excerpt }}
                      />
                      <span className="truncate text-xs text-muted-foreground">
                        {r.meta.section}
                      </span>
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
          <div
            className="flex gap-4 border-t px-4 py-2.5 text-xs text-muted-foreground"
            aria-hidden="true"
          >
            <span className="flex items-center gap-1.5">
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd>
              {hints.move}
            </span>
            <span className="flex items-center gap-1.5">
              <Kbd>
                <ArrowElbowDownLeftIcon />
              </Kbd>
              {hints.open}
            </span>
            <span className="flex items-center gap-1.5">
              <Kbd>Esc</Kbd>
              {hints.close}
            </span>
          </div>
        </Command>
      </CommandDialog>
    </DirectionProvider>
  )
}
