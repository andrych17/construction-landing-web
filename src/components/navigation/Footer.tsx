'use client';

import React from 'react';
import Link from './LocaleLink';
import ModernWwLogo from '@/components/ui/ModernWwLogo';
import { useLanguage } from '@/context/LanguageContext';
import { useSiteContent } from '@/context/SiteContentContext';

export default function Footer() {
  const { t } = useLanguage();
  const { contact: SITE_CONTACT } = useSiteContent();

  return (
    <footer className="py-12 bg-[#050505] text-neutral-400 border-t border-white/[0.08] w-full">
      <div className="w-full px-6 sm:px-10 md:px-16 lg:px-20 max-w-frame mx-auto flex flex-col lg:flex-row justify-between items-center gap-6 font-mono text-xs">
        <div className="flex flex-col sm:flex-row items-center gap-3.5 text-center sm:text-left">
          <Link href="/" className="flex min-h-11 items-center gap-2.5 group">
            <ModernWwLogo variant="mark" size="sm" />
            <span className="font-display font-bold text-white tracking-widest text-sm group-hover:text-amber-400 transition-colors">
              WONDERFUL WORKS
            </span>
          </Link>
          <span className="hidden sm:inline text-neutral-400" aria-hidden="true">|</span>
          <span className="text-neutral-400">
            Wonderful Works Construction · General Contractor · Design & Build
          </span>
        </div>

        <nav aria-label={t('Navigasi footer', 'Footer navigation')} className="flex flex-wrap lg:flex-nowrap lg:shrink-0 items-center justify-center gap-x-6 text-neutral-400 font-mono text-xs uppercase tracking-wider">
          <Link href="/" className="inline-flex min-h-11 items-center hover:text-white transition-colors">{t('Beranda', 'Home')}</Link>
          <Link href="/about" className="inline-flex min-h-11 items-center hover:text-white transition-colors">{t('Tentang Kami', 'About Us')}</Link>
          <Link href="/services" className="inline-flex min-h-11 items-center hover:text-white transition-colors">{t('Layanan', 'Services')}</Link>
          <Link href="/projects" className="inline-flex min-h-11 items-center hover:text-white transition-colors">{t('Proyek', 'Projects')}</Link>
          <Link href="/contact" className="inline-flex min-h-11 items-center hover:text-white transition-colors">{t('Kontak', 'Contact')}</Link>
        </nav>

        <div className="text-center lg:text-right text-neutral-400">
          <span>Copyright wwconstruction.id ©{new Date().getFullYear()} {t('Hak Cipta Dilindungi', 'All Rights Reserved')}</span>
          <span className="block sm:inline sm:before:content-['·'] sm:before:mx-2 text-neutral-400">
            {SITE_CONTACT.studio.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
