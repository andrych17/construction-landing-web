import type { Metadata } from 'next';
import { localePath, type LangProps, type Locale } from '@/lib/locale';

export const SITE = 'https://wwconstruction.id';
const BRAND = 'Wonderful Works Construction';
export const SITE_TITLE: Record<Locale, string> = {
  id: `Kontraktor Rancang Bangun Surabaya | ${BRAND}`,
  en: `Design & Build Contractor in Surabaya | ${BRAND}`,
};

/** The company in the structured data; every page refers to it by this id. */
export const BUSINESS_ID = `${SITE}/#contractor`;

export const absoluteUrl = (path: string) => new URL(path, SITE).href;

/** Structured data. `<` is escaped because CMS text could otherwise close the script tag. */
export function JsonLd({ data }: { data: object[] }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export const ICONS: Metadata['icons'] = {
  icon: [
    { url: '/icon.svg', type: 'image/svg+xml' },
    { url: '/favicon.ico' },
  ],
  apple: [
    { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
  ],
};

export const OG_IMAGE = {
  url: `${SITE}/images/og-image.jpg`,
  secureUrl: `${SITE}/images/og-image.jpg`,
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: `${BRAND} - Building Spaces That Last`,
};

export function pageUrl(lang: Locale, path: string): string {
  const local = localePath(lang, path);
  return local === '/' ? SITE : SITE + local;
}

/** Canonical and hreflang for a page: both versions list both addresses, or Google ignores the pair. */
export function pageAlternates(lang: Locale, path: string) {
  const languages = { id: pageUrl('id', path), en: pageUrl('en', path), 'x-default': pageUrl('id', path) };
  return { canonical: languages[lang], languages };
}

// A section's `openGraph` replaces the root layout's whole block, so url and image have to be passed again.
export function openGraph(lang: Locale, path: string, title: string, description: string): NonNullable<Metadata['openGraph']> {
  return {
    title,
    description,
    url: pageUrl(lang, path),
    siteName: BRAND,
    locale: lang === 'en' ? 'en_US' : 'id_ID',
    alternateLocale: lang === 'en' ? 'id_ID' : 'en_US',
    type: 'website',
    images: [OG_IMAGE],
  };
}

/** `generateMetadata` of a public page. */
export function pageMetadata(path: string, copy: Record<Locale, { title: string; description: string }>) {
  return async ({ params }: LangProps): Promise<Metadata> => {
    const lang = (await params).lang as Locale;
    const { title, description } = copy[lang];
    return {
      title,
      description,
      alternates: pageAlternates(lang, path),
      openGraph: openGraph(lang, path, `${title} | ${BRAND}`, description),
    };
  };
}
