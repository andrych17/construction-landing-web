'use client';

import React, { useState, useEffect } from 'react';
import Link, { LanguageSwitch } from './LocaleLink';
import { usePathname } from 'next/navigation';
import { LuPhone, LuX, LuArrowUpRight } from 'react-icons/lu';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import ModernWwLogo from '@/components/ui/ModernWwLogo';
import { useLanguage } from '@/context/LanguageContext';
import { useSiteContent } from '@/context/SiteContentContext';
import { barePath } from '@/lib/locale';

/** Opens as a modal, so Tab stays inside the menu, and starts on the close button. */
function openMenu(menu: HTMLDialogElement | null) {
  if (!menu || menu.open) return;
  menu.showModal();
  menu.querySelector<HTMLElement>('[data-close]')?.focus();
}

export default function Navbar({ placement = 'fixed' }: { placement?: 'fixed' | 'absolute' }) {
  const pathname = barePath(usePathname());
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();
  const { contact: SITE_CONTACT, waLink } = useSiteContent();

  const navLinks = [
    { href: '/', num: '01', label: t('BERANDA', 'HOME'), desc: t('Studio & proyek pilihan', 'Studio & selected projects') },
    { href: '/about', num: '02', label: t('TENTANG KAMI', 'ABOUT US'), desc: t('Filosofi & founder', 'Philosophy & founder') },
    { href: '/services', num: '03', label: t('LAYANAN', 'SERVICES'), desc: t('Layanan & 7 alur kerja', 'Services & 7-step workflow') },
    { href: '/projects', num: '04', label: t('PROYEK', 'PROJECTS'), desc: t('Portofolio proyek', 'Project portfolio') },
    { href: '/contact', num: '05', label: t('KONTAK', 'CONTACT'), desc: t('Konsultasi langsung', 'Direct consultation') },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Kunci scroll body selama menu terbuka. Escape dan fokus keyboard diurus <dialog>.
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`${placement} top-0 left-0 right-0 z-40 transition-all duration-500 ease-expo ${
          scrolled
            ? 'bg-[#030303]/90 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.8)] py-4'
            : 'bg-transparent border-b border-white/[0.04] py-6 sm:py-8'
        }`}
      >
        <div className="w-full px-6 sm:px-10 md:px-16 lg:px-20 max-w-frame mx-auto">
          <div className="flex items-center justify-between gap-6">
            {/* Left: Authentic Wonderful Works Construction Brand Lockup */}
            <Link
              href="/"
              className="flex items-center gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-sm"
              aria-label="Wonderful Works Construction Home"
            >
              <ModernWwLogo variant="mark" size="md" />
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-lg leading-tight sm:text-xl font-bold text-white uppercase tracking-tight group-hover:text-amber-400 transition-colors">
                    Wonderful Works
                  </span>
                  <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                </div>
                <span className="hidden sm:block font-mono text-[10px] tracking-[0.22em] text-neutral-200 uppercase drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                  CONSTRUCTION · GENERAL CONTRACTOR · DESIGN & BUILD
                </span>
              </div>
            </Link>

            {/* Center/Right Desktop Navigation Links */}
            <nav
              aria-label={t('Navigasi utama', 'Main navigation')}
              className="hidden lg:flex items-center gap-5 xl:gap-7 2xl:gap-10 font-mono text-xs tracking-[0.2em] 2xl:tracking-[0.25em] uppercase drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]"
            >
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href === '/projects' && pathname.startsWith('/projects/'));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`py-2 relative group whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 transition-colors ${
                      isActive ? 'text-white font-bold' : 'text-neutral-200 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] bg-amber-400 transition-all duration-300 ease-expo ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right: Language Switcher, Sleek WhatsApp Dispatch & Minimalist Hamburger Button */}
            <div className="flex items-center gap-3 sm:gap-4 lg:gap-6">
              {/* Language Switcher ID / EN (Desktop & Tablet only; on mobile it is housed cleanly in the drawer menu) */}
              <LanguageSwitch className="hidden sm:flex bg-black/40 px-1" />

              {SITE_CONTACT.whatsapp && (
              <a
                href={waLink(t('Halo Wonderful Works Construction, saya ingin konsultasi rancang bangun.', 'Hello Wonderful Works Construction, I would like to inquire about an architectural project.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden xl:flex items-center gap-2 px-5 py-2.5 rounded-none border border-white/15 hover:border-amber-400/80 bg-white/5 hover:bg-amber-400 hover:text-black text-white font-mono text-xs tracking-wider transition-all duration-300 ease-expo min-h-11 active:scale-[0.98]"
              >
                <FaWhatsapp className="w-3.5 h-3.5 text-amber-400 hover:text-black" />
                <span className="whitespace-nowrap">{t('KONSULTASI', 'CONSULTATION')}</span>
              </a>
              )}

              {/* Minimalist Architectural Hamburger Button */}
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="lg:hidden group flex items-center gap-3 px-4 py-2 rounded-none border border-white/15 hover:border-white bg-black/40 hover:bg-white/10 transition-all duration-300 ease-expo cursor-pointer min-h-11 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                aria-label={t('Buka menu navigasi', 'Open navigation menu')}
                aria-haspopup="dialog"
                aria-expanded={isOpen}
              >
                <span className="font-mono text-xs font-semibold tracking-[0.25em] text-neutral-200 group-hover:text-white uppercase">
                  MENU
                </span>
                <div className="flex flex-col gap-1.5 w-5 items-end">
                  <span className="w-5 h-[1.5px] bg-white transition-all duration-300 ease-expo group-hover:w-5" />
                  <span className="w-3.5 h-[1.5px] bg-amber-400 transition-all duration-300 ease-expo group-hover:w-5" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Architectural Overlay Menu */}
        {isOpen && (
          <dialog
            ref={openMenu}
            onClose={() => setIsOpen(false)}
            aria-label={t('Menu navigasi', 'Navigation menu')}
            className="menu-in m-0 h-full max-h-none w-full max-w-none text-white fixed inset-0 z-50 bg-[#030303]/98 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-12 md:p-16 overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between w-full max-w-frame mx-auto border-b border-white/10 pb-6 gap-2">
              <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <ModernWwLogo variant="mark" size="md" />
                <span className="font-display text-lg leading-tight sm:text-2xl font-bold text-white uppercase tracking-tight">
                  Wonderful Works
                </span>
              </Link>
              
              <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
                {/* Language Switcher in Mobile Drawer */}
                <LanguageSwitch className="flex bg-white/5 px-1" />

                <button
                  type="button"
                  data-close
                  onClick={(e) => e.currentTarget.closest('dialog')?.close()}
                  className="group flex min-h-11 items-center gap-1.5 sm:gap-2.5 px-3 sm:px-5 py-2 sm:py-2.5 rounded-none border border-white/20 hover:border-amber-400 text-white hover:text-amber-400 transition-colors font-mono text-xs tracking-widest cursor-pointer active:scale-[0.98]"
                  aria-label={t('Tutup menu navigasi', 'Close navigation menu')}
                >
                  <LuX className="w-4 h-4 transition-transform group-hover:rotate-90" />
                  <span className="hidden xs:inline sm:inline">{t('TUTUP', 'CLOSE')}</span>
                </button>
              </div>
            </div>

            {/* Menu Links in Monumental Architectural Font */}
            <div className="w-full max-w-frame mx-auto my-auto py-6 sm:py-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-8 space-y-3 sm:space-y-5 md:space-y-6">
                  {navLinks.map((link, idx) => {
                    const isActive = pathname === link.href || (link.href === '/projects' && pathname.startsWith('/projects/'));
                    return (
                      <div
                        key={link.href}
                        className="menu-item-in"
                        style={{ animationDelay: `${idx * 0.06}s` }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className="group flex items-baseline gap-3.5 sm:gap-6 py-1.5 sm:py-2 transition-transform duration-300 ease-expo hover:translate-x-2 sm:hover:translate-x-4"
                        >
                          <span className="font-mono text-xs sm:text-xs text-amber-400 tracking-widest font-semibold">
                            {link.num}
                          </span>
                          <span
                            className={`font-display text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight transition-colors ${
                              isActive
                                ? 'text-amber-400'
                                : 'text-white group-hover:text-amber-400'
                            }`}
                          >
                            {link.label}
                          </span>
                          <span className="hidden md:inline font-mono text-xs text-neutral-400 tracking-wider">
                            — {link.desc}
                          </span>
                        </Link>
                      </div>
                    );
                  })}
                </div>

                {/* Right Info Column (Contact & Address) */}
                <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-12 space-y-8">
                  <div>
                    <span className="font-mono text-xs tracking-[0.25em] text-neutral-400 uppercase block mb-2 font-bold">
                      HEADQUARTERS
                    </span>
                    <p className="font-display text-lg font-bold text-white mb-1 uppercase">{SITE_CONTACT.studio.name}</p>
                    <address className="text-sm text-neutral-400 leading-relaxed font-sans not-italic">
                      {SITE_CONTACT.studio.lines.join(', ')}
                    </address>
                  </div>

                  <div>
                    <span className="font-mono text-xs tracking-[0.25em] text-neutral-400 uppercase block mb-2 font-bold">
                      DIRECT INQUIRIES
                    </span>
                    <a
                      href={waLink(t('Halo Wonderful Works Construction, saya ingin konsultasi rancang bangun.', 'Hello Wonderful Works Construction, I would like to inquire about an architectural project.'))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 items-center gap-2 text-white hover:text-amber-400 font-mono text-sm transition-colors"
                    >
                      <LuPhone className="w-3.5 h-3.5 text-amber-400" />
                      <span>{SITE_CONTACT.whatsappLabel}</span>
                      <LuArrowUpRight className="w-3 h-3 text-neutral-400 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>

                  <div>
                    <span className="font-mono text-xs tracking-[0.25em] text-neutral-400 uppercase block mb-2 font-bold">
                      OFFICIAL INSTAGRAM
                    </span>
                    <a
                      href={SITE_CONTACT.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 items-center gap-2 text-white hover:text-amber-400 font-mono text-sm transition-colors"
                    >
                      <FaInstagram className="w-3.5 h-3.5 text-amber-400" />
                      <span>{SITE_CONTACT.instagramHandle}</span>
                      <LuArrowUpRight className="w-3 h-3 text-neutral-400 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Coordinates Footer */}
            <div className="w-full max-w-frame mx-auto border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-neutral-400 gap-4">
              <span>© {new Date().getFullYear()} WONDERFUL WORKS CONSTRUCTION</span>
              <span className="text-neutral-400">SURABAYA · INDONESIA</span>
            </div>
          </dialog>
        )}
    </>
  );
}
