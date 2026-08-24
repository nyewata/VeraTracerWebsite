/**
 * Locale plumbing.
 *
 * Deliberately client-side for now: reading a cookie in a server component
 * would opt every page out of static prerendering, and the whole site is
 * currently static. The upgrade path when content is actually translated is
 * `src/app/[locale]/…` with real `/sw-TZ/...` URLs — every lookup already goes
 * through `useT()`, so that change touches routing only, not components.
 */

export const LOCALES = [
  { code: "en-US", label: "English", region: "U.S.", htmlLang: "en-US" },
  { code: "sw-TZ", label: "Kiswahili", region: "Afrika Mashariki", htmlLang: "sw" },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];

export const DEFAULT_LOCALE: Locale = "en-US";

/** Read on the client and persisted, so a choice survives navigation. */
export const LOCALE_STORAGE_KEY = "veratracer.locale";

export function isLocale(value: string | null | undefined): value is Locale {
  return LOCALES.some((l) => l.code === value);
}

export function localeMeta(code: Locale) {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}
