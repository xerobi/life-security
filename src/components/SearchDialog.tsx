import * as React from 'react'
import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import type { SearchEntry } from '@/lib/docs'
import { DirectionProvider } from '@/components/ui/direction'
import { Button } from '@/components/ui/button'
import { Kbd } from '@/components/ui/kbd'
import {
  CommandDialog,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip'
import { Separator } from './ui/separator'

interface Props {
  index: SearchEntry[]
  dir: 'ltr' | 'rtl'
  labels: { search: string; title: string; description: string; placeholder: string; empty: string; pages: string }
}

export function SearchDialog({ index, dir, labels }: Props) {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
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
        <TooltipTrigger render={<Button
          variant="ghost"
          size="icon"
          aria-label={labels.search}
          onClick={() => setOpen(true)}
        >
          <MagnifyingGlassIcon />
        </Button>} />
        <TooltipContent>
          <Kbd className="hidden sm:inline-flex" dir="ltr">
            Ctrl K
          </Kbd>
        </TooltipContent>
      </Tooltip>
      <CommandDialog open={open} onOpenChange={setOpen} title={labels.title} description={labels.description} className="sm:max-w-lg">
        <Command>
          <CommandInput placeholder={labels.placeholder} />
          <Separator className="my-2 mx-auto " />
          <CommandList className="max-h-[60dvh]">
            <CommandEmpty>{labels.empty}</CommandEmpty>
            <CommandGroup heading={labels.pages}>
              {index.flatMap((page) => [
                <CommandItem key={page.href} value={`${page.title} ${page.section}`} onSelect={() => go(page.href)} className='cursor-pointer'>
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate">{page.title}</span>
                    <span className="truncate text-xs text-muted-foreground">{page.section}</span>
                  </span>
                </CommandItem>,
              ])}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </DirectionProvider>
  )
}
