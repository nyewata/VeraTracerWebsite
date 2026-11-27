import type { Dictionary } from "./en-US";

/**
 * Kiswahili (East Africa).
 *
 * Covers shared chrome only. Page bodies — marketing, documentation and the
 * legal pages in particular — are still English and need a human translator;
 * see TODO.md. Product names (VeraTracer, VeraScript, Desktop) are left
 * untranslated on purpose, as brand terms.
 */
export const swTZ: Dictionary = {
  nav: {
    platform: "Jukwaa",
    desktop: "Desktop",
    pricing: "Bei",
    docs: "Nyaraka",
    getDesktop: "Pata Desktop",
    download: "Pakua",
    notify: "Pata taarifa",
    openMenu: "Fungua menyu",
    closeMenu: "Funga menyu",
  },
  footer: {
    tagline: "Uchambuzi unaoweza kurudisha nyuma.",
    product: "Jukwaa",
    learn: "Jifunze",
    company: "Kampuni",
    legal: "Kisheria",
    veraTracerDesktop: "VeraTracer Desktop",
    signIn: "Ingia",
    cloudRuns: "Uendeshaji wa wingu",
    connectors: "Viunganishi",
    documentation: "Nyaraka",
    gettingStarted: "Kuanza",
    workedExample: "Mfano wa vitendo",
    vsNotebooks: "dhidi ya notebooks",
    checkpoints: "Vituo vya ukaguzi",
    veraScript: "VeraScript",
    about: "Kuhusu",
    changelog: "Kumbukumbu ya mabadiliko",
    contact: "Wasiliana nasi",
    security: "Usalama",
    privacy: "Faragha",
    terms: "Masharti",
    rights: "Haki zote zimehifadhiwa.",
    notes: "Vidokezo",
    backToReference: "Rudi kwenye marejeleo",
  },
  language: {
    label: "Lugha",
    change: "Badilisha lugha",
  },
};
