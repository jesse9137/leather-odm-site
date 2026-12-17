export const LOCALES = ['en', 'de', 'fr'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_LABELS: Record<Locale, { name: string; short: string; hreflang: string }> = {
  en: { name: 'English', short: 'EN', hreflang: 'en-US' },
  de: { name: 'Deutsch', short: 'DE', hreflang: 'de-DE' },
  fr: { name: 'Français', short: 'FR', hreflang: 'fr-FR' },
};

export function isValidLocale(value: string | undefined): value is Locale {
  return Boolean(value && LOCALES.includes(value as Locale));
}

export function getLocaleFromUrl(url: URL): Locale {
  const [, firstSegment] = url.pathname.split('/');
  if (isValidLocale(firstSegment) && firstSegment !== DEFAULT_LOCALE) {
    return firstSegment;
  }
  return DEFAULT_LOCALE;
}

export function stripLocaleFromPath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const segments = clean.split('/').filter(Boolean);
  if (segments.length > 0 && isValidLocale(segments[0]) && segments[0] !== DEFAULT_LOCALE) {
    const rest = segments.slice(1).join('/');
    return rest ? `/${rest}` : '/';
  }
  return clean;
}

export function getLocalizedPath(path: string, locale: Locale): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const clean = normalized === '/' ? '/' : normalized.replace(/\/+$/, '');
  if (locale === DEFAULT_LOCALE) {
    return clean;
  }
  return clean === '/' ? `/${locale}` : `/${locale}${clean}`;
}

export function getAlternateLinks(pathname: string, siteUrl: string) {
  const basePath = stripLocaleFromPath(pathname);
  const origin = siteUrl.replace(/\/+$/, '');
  return LOCALES.map((locale) => {
    const localized = getLocalizedPath(basePath, locale);
    return {
      locale,
      hreflang: LOCALE_LABELS[locale].hreflang,
      href: `${origin}${localized === '/' ? '' : localized}`,
    };
  });
}
