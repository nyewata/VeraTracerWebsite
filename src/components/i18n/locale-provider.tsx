"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  isLocale,
  localeMeta,
  type Locale,
} from "@/lib/i18n";
import { enUS, type Dictionary } from "@/locales/en-US";
import { swTZ } from "@/locales/sw-TZ";

const dictionaries: Record<Locale, Dictionary> = {
  "en-US": enUS,
  "sw-TZ": swTZ,
};

type Ctx = { locale: Locale; t: Dictionary; setLocale: (l: Locale) => void };

const LocaleContext = createContext<Ctx | null>(null);

/**
 * Locale lives in localStorage and is read through useSyncExternalStore, so
 * the server renders the default and the client corrects during hydration
 * without a mismatch warning or a setState-in-effect.
 */
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  // another tab changing the setting should update this one too
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function getSnapshot(): Locale {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return isLocale(stored) ? stored : DEFAULT_LOCALE;
  } catch {
    // private mode / storage disabled
    return DEFAULT_LOCALE;
  }
}

const getServerSnapshot = (): Locale => DEFAULT_LOCALE;

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      /* still update the UI even if we cannot persist */
    }
    listeners.forEach((l) => l());
  }, []);

  // Keep <html lang> in step with the locale. Setting it only inside
  // setLocale left it stale on the next navigation, since each page render
  // starts from the static layout's value.
  useEffect(() => {
    document.documentElement.lang = localeMeta(locale).htmlLang;
  }, [locale]);

  const value = useMemo(
    () => ({ locale, t: dictionaries[locale], setLocale }),
    [locale, setLocale],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside <LocaleProvider>");
  return ctx;
}

/** Shorthand for the common case of only needing the strings. */
export function useT() {
  return useLocale().t;
}
