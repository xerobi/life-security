export type ToneName = 'info' | 'success' | 'warning' | 'danger'

/** Text colors chosen for contrast in light and dark mode. */
export const toneText: Record<ToneName, string> = {
  info: 'text-blue-700 dark:text-blue-300',
  success: 'text-emerald-700 dark:text-emerald-300',
  warning: 'text-amber-800 dark:text-amber-300',
  danger: 'text-red-700 dark:text-red-300',
}

export const toneBox: Record<ToneName, string> = {
  info: 'border-blue-600 bg-blue-500/10',
  success: 'border-emerald-600 bg-emerald-500/10',
  warning: 'border-amber-600 bg-amber-500/10',
  danger: 'border-red-600 bg-red-500/10',
}
