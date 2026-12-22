
interface Window {
  /** Defined by the inline script in `Layout.astro`. Re-evaluates the theme class on <html>. */
  __applyTheme?: (options?: { doc?: Document; animate?: boolean }) => void
}
