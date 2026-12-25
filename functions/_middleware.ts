/**
 * Cloudflare Pages Edge Middleware: Geo-IP Automatic Locale Routing
 *
 * Behavior:
 * 1. Only intercepts first-time visitors landing on root `/` (preserves direct deep links & SEO URLs).
 * 2. Never redirects search engine crawlers (Googlebot, Bingbot, etc.) so every locale is indexed cleanly.
 * 3. Respects explicit user preference stored in cookie `av_locale` (set when clicking EN/DE/FR switcher).
 * 4. Uses Cloudflare's free built-in `request.cf.country` + `Accept-Language` fallback for multilingual countries (e.g. CH).
 */

interface CfProperties {
  country?: string;
}

const GERMAN_COUNTRIES = new Set(['DE', 'AT', 'LI']);
const FRENCH_COUNTRIES = new Set(['FR', 'MC', 'BE', 'LU']);
const BOT_UA_REGEX =
  /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|whatsapp|linkedinbot|applebot|duckduckbot|yandex|baiduspider|lighthouse|pagespeed/i;

function getCookie(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return null;
}

function detectLocale(country: string | undefined, acceptLanguage: string | null): 'en' | 'de' | 'fr' {
  const code = (country || '').toUpperCase();
  const lang = (acceptLanguage || '').toLowerCase();

  if (GERMAN_COUNTRIES.has(code)) return 'de';
  if (FRENCH_COUNTRIES.has(code)) return 'fr';

  // Switzerland & Canada: inspect Accept-Language before falling back
  if (code === 'CH') {
    if (lang.includes('fr')) return 'fr';
    return 'de';
  }
  if (code === 'CA' && lang.startsWith('fr')) {
    return 'fr';
  }

  // Fallback to browser language if country is unknown (e.g. local preview)
  if (!code) {
    if (lang.startsWith('de')) return 'de';
    if (lang.startsWith('fr')) return 'fr';
  }

  return 'en';
}

export const onRequest = async (context: {
  request: Request & { cf?: CfProperties };
  next: () => Promise<Response>;
}) => {
  const { request, next } = context;
  const url = new URL(request.url);

  // Only auto-route on exact root `/` GET requests
  if (request.method !== 'GET' || url.pathname !== '/') {
    return next();
  }

  // Never redirect search engines or link preview crawlers
  const ua = request.headers.get('user-agent') || '';
  if (BOT_UA_REGEX.test(ua)) {
    return next();
  }

  // Respect explicit user choice saved via language switcher
  const savedLocale = getCookie(request.headers.get('cookie'), 'av_locale');
  if (savedLocale === 'en' || savedLocale === 'de' || savedLocale === 'fr') {
    if (savedLocale !== 'en') {
      return Response.redirect(new URL(`/${savedLocale}`, url.origin).toString(), 302);
    }
    return next();
  }

  // Geo-IP detection via Cloudflare edge metadata
  const detected = detectLocale(request.cf?.country, request.headers.get('accept-language'));
  if (detected !== 'en') {
    const target = new URL(`/${detected}`, url.origin);
    return new Response(null, {
      status: 302,
      headers: {
        Location: target.toString(),
        Vary: 'Accept-Language, Cookie',
        'Cache-Control': 'private, no-store',
      },
    });
  }

  return next();
};
