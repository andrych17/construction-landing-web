'use client';

import React, { createContext, useContext, useState } from 'react';
import type { Locale } from '@/lib/locale';

interface LanguageContextType {
  lang: Locale;
  /** Only in the admin editor. On the site a language is an address, so switching is a link. */
  setLang?: (lang: Locale) => void;
  t: (idText: string, enText: string) => string;
}

const translate = (lang: Locale) => (idText: string, enText: string) => (lang === 'en' ? enText : idText);

const LanguageContext = createContext<LanguageContextType>({ lang: 'id', t: translate('id') });

/** Public pages: the language comes from the address (src/app/[lang]). */
export function LanguageProvider({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return <LanguageContext.Provider value={{ lang, t: translate(lang) }}>{children}</LanguageContext.Provider>;
}

/** Admin editor: shows the same sections, and its ID / EN switch must not navigate away from unsaved work. */
export function EditorLanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Locale>('id');
  return <LanguageContext.Provider value={{ lang, setLang, t: translate(lang) }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
