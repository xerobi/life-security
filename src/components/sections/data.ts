import {
  DatabaseIcon,
  FileTextIcon,
  HeartbeatIcon,
  type Icon,
  LockIcon,
  MagnifyingGlassIcon,
  PlantIcon,
  ShieldCheckIcon,
  UserIcon,
  UsersIcon,
} from '@phosphor-icons/react'

// Text lives in `landing` in src/i18n/ui.ts. These lists match its `items` by index.
// `path` is a docs path without the locale prefix.

// `text` is the index of the matching description in `landing.topics.items` for translated locales.
export const topics: { icon: Icon; path: string; text?: number }[] = [
  { icon: HeartbeatIcon, path: 'emergency-survival', text: 5 },
  { icon: UserIcon, path: 'personal-safety', text: 1 },
  { icon: PlantIcon, path: 'health-environment', text: 3 },
  { icon: DatabaseIcon, path: 'money-identity', text: 2 },
  { icon: LockIcon, path: 'digital', text: 0 },
  { icon: ShieldCheckIcon, path: 'ai-safety' },
]

export const essentials = [
  'emergency-survival/cpr-and-defibrillation',
  'emergency-survival/choking',
  'emergency-survival/severe-bleeding',
  'emergency-survival/house-fire',
  'money-identity/emergency-response',
  'ai-safety/voice-cloning-scams',
]

export const principleIcons: Icon[] = [
  FileTextIcon,
  MagnifyingGlassIcon,
  UsersIcon,
  ShieldCheckIcon,
]
