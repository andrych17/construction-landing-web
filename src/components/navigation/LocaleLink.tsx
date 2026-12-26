'use client';

import type { ComponentProps } from 'react';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { barePath, LANG_COOKIE, localePath, type Locale } from '@/lib/locale';
import { keepPlace } from '@/lib/place';

/** next/link that keeps the visitor in their language: "/about" leads to "/en/about" on an English page. */
export default function LocaleLink({ href, ...rest }: Omit<ComponentProps<typeof NextLink>, 'href'> & { href: string }) {
  const { lang } = useLanguage();
  return <NextLink href={localePath(lang, href)} {...rest} />;
}

const OPTIONS: { to: Locale; label: string; name: string }[] = [
  { to: 'id', label: 'ID', name: 'Bahasa Indonesia' },
  { to: 'en', label: 'EN', name: 'English' },
];

/** ID / EN. On the site: links to this page in the other language, and the choice is remembered. */
export function LanguageSwitch({ className }: { className: string }) {
  const { lang, setLang } = useLanguage();
  const path = barePath(usePathname());

  return (
    <div role="group" aria-label="Language selector" className={`items-center border border-white/20 font-mono text-xs tracking-wider ${className}`}>
      {OPTIONS.map(({ to, label, name }, index) => {
        const look = {
          'aria-label': name,
          className: `inline-flex min-h-8 min-w-8 items-center justify-center transition-colors cursor-pointer ${
            lang === to ? 'text-amber-400 font-bold' : 'text-neutral-400 hover:text-white'
          }`,
        };
        return (
          <span key={to} className="contents">
            {index > 0 && <span className="text-white/20 select-none mx-0.5">/</span>}
            {setLang ? (
              <button type="button" onClick={() => setLang(to)} aria-pressed={lang === to} {...look}>
                {label}
              </button>
            ) : (
              // A plain link: <html lang> changes with the page.
              <a
                href={localePath(to, path)}
                hrefLang={to}
                lang={to}
                aria-current={lang === to ? 'true' : undefined}
                onClick={(event) => {
                  document.cookie = `${LANG_COOKIE}=${to}; path=/; max-age=31536000; samesite=lax`;
                  event.currentTarget.search = window.location.search;
                  event.currentTarget.hash = window.location.hash;
                  keepPlace(event);
                }}
                {...look}
              >
                {label}
              </a>
            )}
          </span>
        );
      })}
    </div>
  );
}
