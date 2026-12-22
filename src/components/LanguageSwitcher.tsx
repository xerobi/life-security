import { CheckIcon } from '@phosphor-icons/react'
import { DirectionProvider } from '@/components/ui/direction'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Icon, type IconName } from './icons'
import type { Locale } from '@/i18n/ui'

export interface Alternate {
  locale: string
  label: string
  href: string
}

interface Props {
  current: string
  dir: 'ltr' | 'rtl'
  label: string
  alternates: Alternate[]
}

const localeToFlag: Record<Locale, IconName> = {
  en: 'flag-us',
  'zh-Hans': 'flag-cn',
  hi: 'flag-in',
  es: 'flag-es',
  ar: 'flag-sa',
  fr: 'flag-fr',
  bn: 'flag-bd',
  ru: 'flag-ru',
  pt: 'flag-pt',
  ur: 'flag-pk',
  id: 'flag-id',
}

export function LanguageSwitcher({ current, dir, label, alternates }: Props) {
  const flagName = localeToFlag[current] ?? 'flag-us'

  return (
    <DirectionProvider direction={dir}>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label={label} />}>
          <Icon name={flagName} size={16} className='rounded-sm' />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-fit">
          {alternates.map((alt) => (
            <DropdownMenuItem
              key={alt.locale}
              render={<a href={alt.href} lang={alt.locale} hrefLang={alt.locale} />}
              className="justify-between cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Icon name={localeToFlag[alt.locale] ?? 'flag-us'} size={16} className='rounded-sm' />
                {alt.label}
              </span>
              {alt.locale === current && <CheckIcon aria-hidden />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </DirectionProvider>
  )
}