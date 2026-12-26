// Lets plain `tsc` resolve `.astro` imports from `.ts` files. Astro's own tooling types them fully.
declare module '*.astro' {
  const component: (props: Record<string, unknown>) => unknown
  export default component
}
