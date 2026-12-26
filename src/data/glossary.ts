/** The single home for short definitions. Every entry needs a primary source. */
export type GlossaryEntry = {
  /** Shown in the tooltip. `en` is the master; translations follow it. */
  definition: { en: string; [locale: string]: string }
  source: string
}

export const glossary: Record<string, GlossaryEntry> = {
  OpenPGP: {
    definition: {
      en: 'Open Pretty Good Privacy: a standard message format for encryption and digital signatures',
    },
    source: 'https://www.rfc-editor.org/rfc/rfc9580',
  },
  'S/MIME': {
    definition: {
      en: 'Secure/Multipurpose Internet Mail Extensions: a standard for signing and encrypting email',
    },
    source: 'https://www.rfc-editor.org/rfc/rfc8551',
  },
}
