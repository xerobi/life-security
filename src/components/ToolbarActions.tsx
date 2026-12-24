
import { useState } from 'react'
import { Languages, Share2, Pencil, Check } from 'lucide-react'

import { Button } from '@xerobi/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@xerobi/ui/tooltip'

interface ToolbarActionsProps {
  share?: string
  shareText: string
  copiedText: string
  editText: string
  editUrl: string
  languages?: {
    code: string
    label: string
    href: string
    current: boolean
  }[]
  languageLabel: string
}

export default function ToolbarActions({
  share,
  shareText,
  copiedText,
  editText,
  editUrl,
  languages = [],
  languageLabel,
}: ToolbarActionsProps) {
  const [copied, setCopied] = useState(false)

  async function handleShare() {
    if (!share) return

    const url = share + window.location.hash

    try {
      if (navigator.share) {
        await navigator.share({
          title: document.title,
          url,
        })
        return
      }

      await navigator.clipboard.writeText(url)
      setCopied(true)

      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore cancellation and clipboard errors.
    }
  }

  return (
    <TooltipProvider>
      <div className="flex items-center gap-1">
        {languages.length > 1 && (
          <details className="relative" data-menu>
            <summary className="list-none">
              <Tooltip>
                <TooltipTrigger>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    aria-label={languageLabel}
                  >
                    <Languages className="size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{languageLabel}</TooltipContent>
              </Tooltip>
            </summary>

            <ul className="absolute end-0 top-full z-20 mt-1 max-h-72 w-52 overflow-y-auto rounded-md border bg-popover p-1 shadow-md">
              {languages.map((language) => (
                <li key={language.code}>
                  <a
                    href={language.href}
                    lang={language.code}
                    hrefLang={language.code}
                    aria-current={language.current ? 'page' : undefined}
                    className="flex items-center justify-between gap-2 rounded px-2 py-1.5 text-sm hover:bg-muted"
                  >
                    {language.label}
                    {language.current && (
                      <Check className="size-3.5 text-muted-foreground" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        )}

        {share && (
          <Tooltip>
            <TooltipTrigger>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8"
                aria-label={copied ? copiedText : shareText}
                onClick={handleShare}
              >
                {copied ? (
                  <Check className="size-4" />
                ) : (
                  <Share2 className="size-4" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {copied ? copiedText : shareText}
            </TooltipContent>
          </Tooltip>
        )}

        <Tooltip>
          <TooltipTrigger>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-8"
              aria-label={editText}
              render={
                <a
                  href={editUrl}
                  target="_blank"
                  rel="noopener"
                />
              }
            >
              <Pencil className="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>{editText}</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}
