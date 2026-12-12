// Supported languages. URLs are prefixed with the locale: /en/..., /es/...
// src/proxy.ts sends un-prefixed requests to the visitor's saved or browser language.
export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const localeNames: Record<Locale, string> = { en: "English", es: "Español" };

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Prefix an internal path with the locale: href("es", "/contact") -> "/es/contact" */
export const href = (lang: Locale, path: string) => (path === "/" ? `/${lang}` : `/${lang}${path}`);
