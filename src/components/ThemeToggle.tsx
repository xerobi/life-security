import * as React from 'react'
import { DesktopIcon, MoonIcon, SunIcon } from '@phosphor-icons/react'
import { DirectionProvider } from '@/components/ui/direction'
import { Button } from '@/components/ui/button'

type Theme = 'light' | 'dark' | 'system'

const ORDER: Theme[] = ['light', 'dark', 'system']

const read = (): Theme => {
  try {
    const v = localStorage.getItem('theme')
    return v === 'light' || v === 'dark' ? v : 'system'
  } catch {
    return 'system'
  }
}

interface Props {
  dir: 'ltr' | 'rtl'
  labels: { toggle: string; light: string; dark: string; system: string }
}

export function ThemeToggle({ dir, labels }: Props) {
  const [theme, setTheme] = React.useState<Theme>('system')
  React.useEffect(() => setTheme(read()), [])

  const cycle = () => {
    const i = ORDER.indexOf(theme)
    const next = ORDER[(i + 1) % ORDER.length]
    try {
      next === 'system' ? localStorage.removeItem('theme') : localStorage.setItem('theme', next)
    } catch { }
    window.__applyTheme?.({ animate: true })
    setTheme(next)
  }

  const Icon =
    theme === 'light' ? SunIcon : theme === 'dark' ? MoonIcon : DesktopIcon

  const label =
    theme === 'light' ? labels.light : theme === 'dark' ? labels.dark : labels.system

  return (
    <DirectionProvider direction={dir}>
      <Button
        variant="ghost"
        size="icon"
        aria-label={`${labels.toggle}: ${label}`}
        onClick={cycle}
      >
        <Icon />
      </Button>
    </DirectionProvider>
  )
}