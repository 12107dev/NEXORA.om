/**
 * Global site configuration — contact details and social links.
 * Replace the placeholders before launch.
 * Translatable text (tagline, location, etc.) lives in src/i18n/ui.ts.
 */
export const site = {
  name: 'NEXORA',
  /** PLACEHOLDER — replace with the real inbox before going live. */
  email: 'hello@nexora.om',
  /** PLACEHOLDER — replace with the real Instagram profile. */
  instagram: { handle: '@nexora.om', url: 'https://www.instagram.com/' },
} as const;

/** Section ids, in page order. Labels come from `t.nav[id]`. */
export const navItems = ['home', 'services', 'projects', 'about', 'process', 'pricing', 'faq', 'contact'] as const;

export type SectionId = (typeof navItems)[number];
