/**
 * Source of truth for copy that appears in shared chrome. Every other locale is
 * typed against this shape, so a missing key is a compile error rather than a
 * blank string in production.
 */
export const enUS = {
  nav: {
    platform: "Platform",
    desktop: "Desktop",
    pricing: "Pricing",
    docs: "Docs",
    getDesktop: "Get Desktop",
    download: "Download",
    notify: "Get notified",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  footer: {
    tagline: "Analysis you can rewind.",
    product: "Platform",
    learn: "Learn",
    company: "Company",
    legal: "Legal",
    veraTracerDesktop: "VeraTracer Desktop",
    signIn: "Sign in",
    cloudRuns: "Cloud runs",
    connectors: "Connectors",
    documentation: "Documentation",
    gettingStarted: "Getting started",
    workedExample: "Worked example",
    vsNotebooks: "vs notebooks",
    checkpoints: "Checkpoints",
    veraScript: "VeraScript",
    about: "About",
    changelog: "Changelog",
    contact: "Contact",
    security: "Security",
    privacy: "Privacy",
    terms: "Terms",
    rights: "All rights reserved.",
    notes: "Notes",
    backToReference: "Back to reference",
  },
  language: {
    label: "Language",
    change: "Change language",
  },
} as const;

/**
 * Same key shape as the source, but values widened to `string`. `as const`
 * above pins each value to its own literal type, which would otherwise demand
 * that a translation be character-identical to the English.
 *
 * A missing or misspelled key is still a compile error — which is the point.
 */
type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };

export type Dictionary = Widen<typeof enUS>;
