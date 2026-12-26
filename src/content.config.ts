import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

import { defineCollection } from 'astro:content'

/**
 * One collection for all documentation. Files live in `content/<locale>/<section>/…`:
 *   content/en/basic-knowledge/index.mdx        → /basic-knowledge/          (section index)
 *   content/bn/basic-knowledge/index.mdx        → /bn/basic-knowledge/
 * A page missing in a locale falls back to the English file (see `src/lib/docs.ts`).
 */
const docs = defineCollection({
  loader: glob({ base: './content', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Phosphor icon name shown in the sidebar; see `iconMap` in `DocsNav.tsx`. */
    icon: z.string().optional(),
    /** Sort position within a section (section index always comes first). */
    order: z.number().default(0),
    /** Banner above the article, also used for social previews. `src` is a file in `public/` or a full URL. */
    cover: z
      .object({ src: z.string(), alt: z.string(), caption: z.string().optional() })
      .optional(),
    pubDate: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    /** Written by `stamp.mjs review` after a person has checked the page. Never edit by hand. */
    review: z.object({ date: z.coerce.date(), by: z.string(), hash: z.string() }).optional(),
    /** Translations only: hash of the English text they were made from (`stamp.mjs translation`). */
    sourceHash: z.string().optional(),
    /** Shown as an accordion at the end of the page and published as FAQPage data (answer engines quote these). */
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
  }),
})

/**
 * Fumadocs-style `meta.json`: one per folder (and one at `content/<locale>/meta.json` for the top level).
 * Fields are merged over the default-locale file, so a translation only needs to override what differs
 * (usually just `title`). See `content/meta.schema.json` for editor autocomplete.
 */
const meta = defineCollection({
  loader: glob({ base: './content', pattern: '**/meta.json' }),
  schema: z.object({
    /** Sidebar title of the folder. Defaults to its index page title, then the folder name. */
    title: z.string().optional(),
    description: z.string().optional(),
    /** Phosphor icon name; see `docIcons` in `DocsNav.tsx`. */
    icon: z.string().optional(),
    /**
     * Item order. Entries: `name` (page or folder), `...` (the rest, by order/title), `z...a` (the rest, reversed),
     * `!name` (exclude), `---Title---` / `---` (separator), `[Text](url)` and `[Icon][Text](url)` (link).
     * When omitted, every item is shown. When given without `...`, unlisted items are hidden from navigation
     * (their pages still exist at their URLs).
     */
    pages: z.array(z.string()).optional(),
    /** Nested folders: start expanded. Folders that contain the current page always start expanded. */
    defaultOpen: z.boolean().optional(),
    /** Nested folders: `false` renders the folder as an always-open labelled group without a toggle. Default `true`. */
    collapsible: z.boolean().optional(),
    /** Position among siblings when `pages` doesn't place it explicitly. */
    order: z.number().optional(),
  }),
})

/**
 * Blog posts live outside `content/` so they never appear in the docs navigation:
 *   blog/en/my-post.mdx  → /blog/my-post/
 *   blog/bn/my-post.mdx  → /bn/blog/my-post/
 * A post missing in a locale falls back to the English file (see `src/lib/blog.ts`).
 */
const blog = defineCollection({
  loader: glob({ base: './blog', pattern: '*/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().optional(),
    tags: z.array(z.string()).default([]),
    /** Drafts are visible in `astro dev` and left out of production builds. */
    draft: z.boolean().default(false),
  }),
})

export const collections = { docs, meta, blog }
