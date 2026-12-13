"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { content, defaultLocale, locales, type Locale, type SiteContent } from "@/data/content";

type SiteContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: SiteContent;
};

const SiteContext = createContext<SiteContextValue | null>(null);
const LOCALE_KEY = "portfolio-locale";

export function SiteProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(defaultLocale);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(LOCALE_KEY) as Locale | null;
    if (stored && locales.includes(stored)) setLocale(stored);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    window.localStorage.setItem(LOCALE_KEY, locale);
    document.documentElement.lang = locale;
  }, [mounted, locale]);

  const value = useMemo(() => ({ locale, setLocale, t: content[locale] }), [locale]);

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used within SiteProvider");
  return ctx;
}
