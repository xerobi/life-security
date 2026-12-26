import { useState } from 'react'

import { Button } from '@xerobi/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@xerobi/ui/dropdown-menu'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@xerobi/ui/tooltip'
import { Check, Languages, Pencil, Share2 } from 'lucide-react'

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
          <DropdownMenu>
            <Tooltip>
              {/* One button that is both the tooltip and the menu trigger: nested buttons swallow clicks. */}
              <DropdownMenuTrigger
                render={
                  <TooltipTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8"
                        aria-label={languageLabel}
                      />
                    }
                  />
                }
              >
                <Languages className="size-4" />
              </DropdownMenuTrigger>
              <TooltipContent>{languageLabel}</TooltipContent>
            </Tooltip>
            <DropdownMenuContent align="end" className="w-52">
              {languages.map((language) => (
                <DropdownMenuItem
                  key={language.code}
                  className="justify-between cursor-pointer"
                  render={
                    <a
                      href={language.href}
                      lang={language.code}
                      hrefLang={language.code}
                      aria-current={language.current ? 'page' : undefined}
                    />
                  }
                >
                  {language.label}
                  {language.current && <Check className="size-3.5 text-muted-foreground" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {share && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8"
                  aria-label={copied ? copiedText : shareText}
                  onClick={handleShare}
                />
              }
            >
              {copied ? <Check className="size-4" /> : <Share2 className="size-4" />}
            </TooltipTrigger>
            <TooltipContent>{copied ? copiedText : shareText}</TooltipContent>
          </Tooltip>
        )}

        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                aria-label={editText}
                nativeButton={false}
                render={<a href={editUrl} target="_blank" rel="noopener" />}
              />
            }
          >
            <Pencil className="size-4" />
          </TooltipTrigger>
          <TooltipContent>{editText}</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}
