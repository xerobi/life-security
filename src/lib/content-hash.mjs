import { createHash } from 'node:crypto'

/** Fingerprint of a page's text. Re-wrapping and re-indenting do not change it. */
export const contentHash = (body) =>
  createHash('sha256').update(body.replace(/\s+/g, ' ').trim()).digest('hex').slice(0, 12)
