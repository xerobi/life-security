import {
  DatabaseIcon,
  FileTextIcon,
  HeartbeatIcon,
  HouseIcon,
  LockIcon,
  MagnifyingGlassIcon,
  PlantIcon,
  ShieldCheckIcon,
  UserIcon,
  UsersIcon,
  type Icon,
} from '@phosphor-icons/react'

// Text lives in `landing` in src/i18n/ui.ts. These lists match its `items` by index.
// `path` is a docs path without the locale prefix.

export const topics: { icon: Icon; path: string }[] = [
  { icon: LockIcon, path: 'digital' },
  { icon: UserIcon, path: 'personal-safety' },
  { icon: DatabaseIcon, path: 'money-identity' },
  { icon: HeartbeatIcon, path: 'health-environment' },
  { icon: HouseIcon, path: 'personal-safety' },
  { icon: PlantIcon, path: 'emergency-survival' },
]

export const insights: { icon: Icon; path: string; date: string }[] = [
  { icon: LockIcon, path: 'digital/privacy-anonymity', date: '2025-04-24' },
  { icon: UserIcon, path: 'personal-safety', date: '2025-04-16' },
  { icon: DatabaseIcon, path: 'money-identity', date: '2025-04-10' },
]

export const principleIcons: Icon[] = [FileTextIcon, MagnifyingGlassIcon, UsersIcon, ShieldCheckIcon]
