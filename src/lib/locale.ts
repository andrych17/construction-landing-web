/**
 * One address per language: Indonesian at the root ("/about"), English under /en ("/en/about").
 * The pages live in src/app/[lang]; src/middleware.ts rewrites the root addresses to /id, which is never shown.
 */
export const LOCALES = ['id', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

/** Props of the pages and layouts in src/app/[lang]. Its layout only lets LOCALES through. */
export type LangProps = { params: Promise<{ lang: string }> };

/** The visitor's own choice. Written by the ID / EN switch, read by the middleware. */
export const LANG_COOKIE = 'ww_lang';

/** "/en/about" and "/id/about" -> "/about". The /id form is what a prerendered page sees before the rewrite. */
export const barePath = (path: string) => path.replace(/^\/(id|en)(?=\/|$)/, '') || '/';

/** The address of a public page in a language. */
export function localePath(locale: Locale, path: string): string {
  if (locale === 'id') return path;
  return path === '/' ? '/en' : `/en${path}`;
}

type Visit = {
  path: string;
  /** Value of LANG_COOKIE. */
  chosen: string | undefined;
  /** Null for crawlers and for anything but a page load. */
  country: string | null;
  /** The link was clicked on this site. Only the ID / EN switch leads from English to Indonesian, so that is a choice. */
  inside: boolean;
};

type Route =
  | { redirect: string; permanent: boolean }
  /** Same address, page picked from src/app/[lang]. */
  | { rewrite: string };

/**
 * Where a request for a public page goes, or null when the address already carries its language.
 * The visitor's own choice beats the country; an /en address is always answered in English.
 */
export function routeLocale({ path, chosen, country, inside }: Visit): Route | null {
  const bare = barePath(path);
  if (/^\/id(\/|$)/.test(path)) return { redirect: bare, permanent: true };
  if (path !== bare) return null;
  if (country && !inside) {
    const wanted = chosen === 'id' || chosen === 'en' ? chosen : country === 'ID' ? 'id' : 'en';
    if (wanted === 'en') return { redirect: localePath('en', bare), permanent: false };
  }
  return { rewrite: bare === '/' ? '/id' : `/id${bare}` };
}
