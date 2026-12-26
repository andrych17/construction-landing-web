'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from '@/components/navigation/LocaleLink';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import {
  LuArrowUpRight,
  LuCircleCheck,
  LuClock,
  LuMapPin,
  LuPhone,
  LuScale,
  LuShieldCheck,
} from 'react-icons/lu';
import { FaInstagram } from 'react-icons/fa';
import { BuildSequence } from '@/components/home/BuildSequence';
import ModernWwLogo from '@/components/ui/ModernWwLogo';
import HeroMedia from '@/components/ui/HeroMedia';
import FounderSvgPlaceholder from '@/components/ui/FounderSvgPlaceholder';
import { SlideControls } from '@/components/ui/SlideControls';
import { useLanguage } from '@/context/LanguageContext';
import { useSiteContent } from '@/context/SiteContentContext';
import { filled } from '@/components/pages/copy';
import { CENTRA_SERVICES, DEFAULT_HERO_TEXT, DEFAULT_ABOUT_CONTENT, DEFAULT_PAGE_HEROES } from '@/data/siteData';

function formatHeroIntro(text: string) {
  // Highlight quoted phrases like "Building Spaces That Last" or "Quality is our priority"
  const parts = text.split(/("Building Spaces That Last"|“Building Spaces That Last”|"Quality is our priority"|“Quality is our priority”|"[^"]+"|[“"][^”"]+[”"])/gi);
  if (parts.length <= 1) return text;
  return parts.map((part, idx) => {
    if (part.startsWith('"') || part.startsWith('“') || part.startsWith('”')) {
      const clean = part.replace(/^[“"]|[”"]$/g, '');
      return (
        <span key={idx} className="text-amber-400 font-semibold tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          &ldquo;{clean}&rdquo;
        </span>
      );
    }
    return part;
  });
}

const VALUE_ICONS = [LuShieldCheck, LuScale, LuClock, LuCircleCheck];

export function HeroSection({
  anchorId = 'hero',
  line1Id,
  line1En,
  line2Id,
  line2En,
  line3Id,
  line3En,
  introId,
  introEn,
}: {
  anchorId?: string;
  line1Id?: string;
  line1En?: string;
  line2Id?: string;
  line2En?: string;
  line3Id?: string;
  line3En?: string;
  introId?: string;
  introEn?: string;
}) {
  const { t } = useLanguage();
  const { hero, heroText, waLink } = useSiteContent();
  const heroData = heroText || DEFAULT_HERO_TEXT;
  const cards = heroData.valueCards && heroData.valueCards.length >= 4 ? heroData.valueCards : DEFAULT_HERO_TEXT.valueCards;

  const l1 = t(
    line1Id !== undefined && line1Id !== '' ? line1Id : (heroData.line1Id || ''),
    line1En !== undefined && line1En !== '' ? line1En : (heroData.line1En || '')
  );
  const l2 = t(
    line2Id !== undefined && line2Id !== '' ? line2Id : (heroData.line2Id || ''),
    line2En !== undefined && line2En !== '' ? line2En : (heroData.line2En || '')
  );
  const l3 = t(
    line3Id !== undefined && line3Id !== '' ? line3Id : (heroData.line3Id || ''),
    line3En !== undefined && line3En !== '' ? line3En : (heroData.line3En || '')
  );

  const lines = [l1, l2, l3].filter(Boolean);

  return (
    <section
      id={anchorId}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden border-b border-white/[0.08] pt-[38svh] lg:pt-56"
    >
      <HeroMedia src={hero.home.video || undefined} poster={hero.home.poster} alt={t(hero.home.alt, hero.home.altEn)} priority />

      <div className="relative z-10 mx-auto w-full max-w-frame px-6 sm:px-10 md:px-16 lg:px-20">
        <h1 className="mb-8 font-display text-[clamp(3.1rem,8.4vw,8.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-white lg:mb-10">
          {lines.map((line, i) => (
            <span key={line} className="line-mask">
              <span className={line === l3 ? 'text-amber-400' : undefined} style={{ animationDelay: `${i * 0.12}s` }}>
                {line}{' '}
              </span>
            </span>
          ))}
        </h1>

        <div className="mb-12 flex flex-col gap-8 lg:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <p className="max-w-2xl font-sans text-base leading-relaxed text-neutral-100 sm:text-lg reveal-load reveal-delay-2">
            {formatHeroIntro(t(filled(introId, heroData.introId), filled(introEn, heroData.introEn)))}
          </p>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row reveal-load reveal-delay-3">
            <a
              href={waLink(t('Halo Wonderful Works Construction, saya ingin konsultasi rancang bangun.', 'Hello Wonderful Works Construction, I would like to consult on a design & build project.'))}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[52px] items-center justify-center gap-2 bg-amber-500 px-7 py-4 text-sm font-bold text-black transition-colors duration-300 ease-expo hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <LuPhone className="h-4 w-4" />
              <span>{t(heroData.ctaConsultId, heroData.ctaConsultEn)}</span>
            </a>
            <Link
              href="/projects"
              className="flex min-h-[52px] items-center justify-center border border-white/40 bg-black/30 px-7 py-4 text-sm font-bold text-white transition-colors duration-300 ease-expo hover:border-white hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              {t(heroData.ctaPortfolioId, heroData.ctaPortfolioEn)}
            </Link>
          </div>
        </div>

        <ul className="grid grid-cols-2 border-t border-white/20 lg:grid-cols-4 reveal-load reveal-delay-3">
          {cards.slice(0, 4).map((card, i) => {
            const Icon = VALUE_ICONS[i];
            return (
              <li key={card.titleId} className="border-white/15 py-6 pr-4 odd:border-r even:pl-5 lg:border-r lg:py-8 lg:pr-6 lg:last:border-r-0 lg:[&:not(:first-child)]:pl-6">
                <h2 className="mb-2 flex items-center gap-2.5 text-base font-bold text-white sm:text-xl">
                  <Icon className="h-5 w-5 shrink-0 text-amber-400" />
                  {t(card.titleId, card.titleEn)}
                </h2>
                <p className="text-sm leading-relaxed text-neutral-300">{t(card.descId, card.descEn)}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function AboutSection({ anchorId = 'about' }: { anchorId?: string }) {
  const { t } = useLanguage();
  const { about, hero } = useSiteContent();
  const aboutData = about || DEFAULT_ABOUT_CONTENT;

  return (
    <section id={anchorId} className="relative w-full scroll-mt-20 border-b border-white/[0.08] py-24 md:py-32">
      <div className="mx-auto grid w-full max-w-frame gap-12 px-6 sm:px-10 md:px-16 lg:grid-cols-12 lg:gap-16 lg:px-20">
        <div className="flex flex-col justify-between gap-12 lg:col-span-7">
          <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl reveal">
            {t(aboutData.homeTitleId, aboutData.homeTitleEn)}
          </h2>
          <div className="max-w-2xl reveal">
            <p className="mb-8 text-base leading-relaxed text-neutral-200 sm:text-lg md:text-xl">
              {t(aboutData.homeParagraphId, aboutData.homeParagraphEn)}
            </p>
            <Link
              href="/about"
              className="group relative after:absolute after:-inset-y-3 after:inset-x-0 after:content-[''] inline-flex items-center gap-2 border-b border-white/25 pb-1 text-sm font-semibold text-neutral-200 transition-colors hover:border-amber-400 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <span>{t(aboutData.homeCtaId, aboutData.homeCtaEn)}</span>
              <LuArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900 lg:col-span-5 lg:aspect-[4/5] media-reveal">
          <Image
            src={hero.about.poster}
            alt={t(hero.about.alt, hero.about.altEn)}
            fill
            sizes="(max-width: 1024px) 100vw, 900px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export function PhilosophySection({ anchorId = 'philosophy' }: { anchorId?: string }) {
  const { lang, t } = useLanguage();
  const { philosophies } = useSiteContent();

  return (
    <section id={anchorId} className="py-28 md:py-36 border-b border-white/[0.08] scroll-mt-20 w-full">
      <div className="w-full px-6 sm:px-10 md:px-16 lg:px-20 max-w-frame mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-32 reveal">
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight uppercase leading-[1.05] mb-6">
              {t('Filosofi Desain Kami', 'Our Design Philosophy')}
            </h2>
            <p className="text-sm md:text-base text-neutral-400 font-light leading-relaxed mb-8 max-w-md">
              {t(
                'Setiap proyek dimulai dari cara ruang itu akan dipakai dan material yang cocok untuknya.',
                'Every project starts with how the space will be used and which materials suit it.'
              )}
            </p>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {philosophies.map((p, idx) => (
              <details
                key={p.num}
                open={idx === 0}
                className="group border border-white/10 bg-[#0a0a0a] reveal"
              >
                <summary className="list-none [&::-webkit-details-marker]:hidden w-full p-6 sm:p-8 flex justify-between items-center bg-[#111111] hover:bg-[#161616] transition-colors min-h-[64px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
                  <span className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-lg sm:text-xl font-bold text-amber-400">
                      {p.num}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white uppercase tracking-wide">
                      {p.title}
                    </h3>
                    <span className="hidden md:inline font-mono text-xs text-neutral-400 tracking-wider">
                      — {lang === 'en' && p.taglineEn ? p.taglineEn : p.tagline}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 border border-white/20 flex items-center justify-center font-mono text-xl text-white shrink-0 ml-4 transition-all duration-300 ease-expo select-none group-hover:border-amber-400 group-hover:text-amber-400 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>

                <div className="bg-[#181818] border-t border-white/5 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-7">
                    <p className="text-base sm:text-lg text-neutral-200 font-sans leading-relaxed mb-6 font-normal">
                      &ldquo;{lang === 'en' && p.descEn ? p.descEn : p.desc}&rdquo;
                    </p>
                    <p className="text-sm sm:text-base text-neutral-400 leading-relaxed font-sans mb-6 font-light">
                      {lang === 'en' && p.executionEn ? p.executionEn : p.execution}
                    </p>
                    <div className="pt-4 border-t border-white/10 font-mono text-xs text-neutral-400">
                      <span className="text-neutral-300 block mb-1">
                        {t('MATERIAL:', 'MATERIALS:')}
                      </span>
                      <span className="text-neutral-300">
                        {lang === 'en' && p.materialEn ? p.materialEn : p.material}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-5 relative aspect-[4/3] overflow-hidden border border-white/10 media-reveal">
                    <Image
                      src={p.img}
                      alt={p.title}
                      fill
                      priority={idx === 0}
                      className="object-cover brightness-100 contrast-[1.02]"
                      sizes="(max-width: 768px) 100vw, 500px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FounderSection({ anchorId = 'founder' }: { anchorId?: string }) {
  const { lang, t } = useLanguage();
  const { founders } = useSiteContent();

  return (
    <section id={anchorId} className="py-28 md:py-36 border-b border-white/[0.08] bg-[#030303] scroll-mt-20 w-full">
      <div className="w-full px-6 sm:px-10 md:px-16 lg:px-20 max-w-frame mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32 reveal">
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight uppercase leading-[0.95] mb-6">
              The<br />Founder
            </h2>
            <div className="w-16 h-[1.5px] bg-white/25 mb-6" />
            <p className="text-sm md:text-base text-neutral-400 font-light leading-relaxed mb-8 max-w-md">
              {t(
                'Memimpin perencanaan arsitektur dan pelaksanaan konstruksi, dari studi tapak hingga serah terima.',
                'Leading architectural planning and construction execution, from site feasibility to handover.'
              )}
            </p>
          </div>

          <div className="lg:col-span-7">
            {founders.map((founder) => (
              <div key={founder.name} className="group rounded-none bg-[#080808] border border-white/10 hover:border-amber-400/60 p-6 sm:p-10 transition-all duration-500 ease-expo shadow-2xl reveal">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-8">
                  <div className="md:col-span-6">
                    <div className="relative aspect-[3/4] w-full rounded-none overflow-hidden border border-white/15 bg-black shadow-inner">
                      {founder.image ? (
                        <Image
                          src={founder.image}
                          alt={`${founder.name} - ${founder.role}`}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-expo brightness-[0.9] group-hover:brightness-100"
                          sizes="(max-width: 768px) 100vw, 400px"
                        />
                      ) : (
                        <FounderSvgPlaceholder
                          title={t(founder.role, founder.roleEn ?? founder.role)}
                          subtitle={founder.name}
                        />
                      )}
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-none bg-black/80 backdrop-blur-md border border-white/10 font-mono text-xs tracking-widest text-neutral-400 uppercase">
                        {t(founder.role, founder.roleEn ?? founder.role)}
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-6 space-y-4">
                    <div className="font-mono text-xs text-amber-400/90 tracking-widest uppercase">
                      {t(founder.role, founder.roleEn ?? founder.role)} · {t(founder.focus, founder.focusEn ?? founder.focus)}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white group-hover:text-amber-400 transition-colors uppercase">
                      {founder.name}
                    </h3>
                    <div className="font-mono text-xs text-neutral-400">
                      {(lang === 'en' && founder.credentialsEn?.length ? founder.credentialsEn : founder.credentials)?.join(' · ')}
                    </div>
                    <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light font-sans">
                      {t(
                        founder.bio,
                        founder.bioEn ?? founder.bio
                      )}
                    </p>
                    {founder.quote && (
                      <blockquote className="border-l-2 border-amber-400 pl-3 py-1 text-sm text-neutral-400 italic">
                        &ldquo;{t(founder.quote, founder.quoteEn || founder.quote)}&rdquo;
                      </blockquote>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function WorkflowSection({ anchorId = 'workflow' }: { anchorId?: string }) {
  const { t } = useLanguage();

  return <BuildSequence anchorId={anchorId} title={t('Alur Kerja Kami', 'Our Workflow')} />;
}

const SERVICE_GALLERIES: Record<string, { img: string; tagId: string; tagEn: string }[]> = {
  RESIDENTIAL: [
    { img: '/images/projects/luxury_residence_hq.jpg', tagId: 'Modern Luxury', tagEn: 'Modern Luxury' },
    { img: '/images/services/res_modern_tropis.jpg', tagId: 'Modern Tropis', tagEn: 'Modern Tropical' },
    { img: '/images/projects/interior_craftsmanship_hq.jpg', tagId: 'Interior Hunian', tagEn: 'Home Interior' },
    { img: '/images/projects/tropical_facade_hq.jpg', tagId: 'Minimalis Modern', tagEn: 'Modern Minimalist' },
  ],
  COMMERCIAL: [
    { img: '/images/projects/jotun_showroom_hq.jpg', tagId: 'Showroom & Retail', tagEn: 'Showroom & Retail' },
    { img: '/images/services/com_modern_office.jpg', tagId: 'Perkantoran & Workspace', tagEn: 'Offices & Workspaces' },
    { img: '/images/projects/tiger_billiard.jpg', tagId: 'Hiburan & Hospitality', tagEn: 'Leisure & Hospitality' },
    { img: '/images/services/com_logistics_warehouse.jpg', tagId: 'Pergudangan & Logistik', tagEn: 'Warehousing & Logistics' },
  ],
};

function ServiceCardWithCarousel({ srv }: { srv: (typeof CENTRA_SERVICES)[number] }) {
  const { lang, t } = useLanguage();
  const isResidential = srv.category.includes('RESIDENTIAL') || srv.category.includes('RUMAH');
  const slides = isResidential ? SERVICE_GALLERIES.RESIDENTIAL : SERVICE_GALLERIES.COMMERCIAL;
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHeld, setIsHeld] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isHeld || isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length, isHeld, isPaused, prefersReducedMotion]);

  const currentSlide = slides[activeSlide] || {
    img: srv.image,
    tagId: srv.category,
    tagEn: srv.categoryEn || srv.category,
  };

  return (
    <div
      onPointerEnter={(e) => setIsHeld(e.pointerType === 'mouse')}
      onPointerLeave={() => setIsHeld(false)}
      className="group rounded-none bg-[#0b0b0b] border border-white/10 hover:border-amber-400/80 overflow-clip transition-all duration-500 ease-expo flex flex-col justify-between shadow-[0_25px_60px_rgba(0,0,0,0.7)] reveal"
    >
      <div>
        <div className="relative h-[280px] sm:h-[340px] w-full overflow-hidden bg-black media-reveal">
          {/* All slides stay mounted so a change cross-dissolves instead of hard-cutting. */}
          {slides.map((slide, i) => (
            <Image
              key={slide.img}
              src={slide.img}
              alt={i === activeSlide ? t(slide.tagId, slide.tagEn) : ''}
              fill
              className={`object-cover group-hover:scale-105 transition-[opacity,scale] duration-1000 ease-expo brightness-100 contrast-[1.02] ${
                i === activeSlide ? 'opacity-100' : 'opacity-0'
              }`}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/20 to-transparent" />
          <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-none bg-black/75 backdrop-blur-md border border-white/15 font-mono text-xs tracking-widest text-amber-400 uppercase shadow-lg flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span>{t(currentSlide.tagId, currentSlide.tagEn)}</span>
          </div>

          <SlideControls
            count={slides.length}
            active={activeSlide}
            paused={isPaused}
            onSelect={(i) => {
              setActiveSlide(i);
              setIsPaused(true);
            }}
            onTogglePause={() => setIsPaused((prev) => !prev)}
          />
        </div>

        <div className="p-8 sm:p-10">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2 uppercase">
            {isResidential
              ? t('Bangunan Residensial', 'Residential Building')
              : t('Bangunan Komersial', 'Commercial Building')}
          </h3>
          <p className="font-serif text-base text-amber-400/90 italic mb-4">
            &ldquo;{lang === 'en' && srv.subtitleEn ? srv.subtitleEn : srv.subtitle}&rdquo;
          </p>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light mb-8">
            {lang === 'en' && srv.descEn ? srv.descEn : srv.desc}
          </p>

          <div className="mb-6">
            <span className="font-mono text-xs text-neutral-400 tracking-wider uppercase block mb-3 font-bold">
              {t('CAKUPAN KERJA & GAYA:', 'WHAT WE DO & STYLES:')}
            </span>
            <div className="flex flex-wrap gap-2">
              {(lang === 'en' && srv.typesEn ? srv.typesEn : srv.types).map((type) => (
                <span
                  key={type}
                  className="px-3.5 py-1.5 rounded-none bg-white/5 border border-white/10 font-mono text-xs text-neutral-200"
                >
                  {type}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-2.5 font-mono text-sm text-neutral-300">
            {(lang === 'en' && srv.featuresEn ? srv.featuresEn : srv.features).map((feat) => (
              <div key={feat} className="flex items-center gap-2">
                <LuCircleCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-8 sm:px-10 pb-8 pt-2">
        <a
          href="#contact"
          className="group w-full py-3.5 rounded-none border border-white/20 hover:border-amber-400 hover:bg-amber-400 hover:text-black text-white font-mono text-sm tracking-widest uppercase transition-all duration-300 ease-expo flex items-center justify-center gap-2 font-bold"
        >
          <span>
            {isResidential
              ? t('Konsultasi Residensial', 'Inquire Residential')
              : t('Konsultasi Komersial', 'Inquire Commercial')}
          </span>
          <LuArrowUpRight className="w-4 h-4 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}

export function ServicesSection({ anchorId = 'services' }: { anchorId?: string }) {
  const { t } = useLanguage();
  const { services } = useSiteContent();

  return (
    <section id={anchorId} className="py-28 md:py-36 border-b border-white/[0.08] bg-[#050505] scroll-mt-20 w-full">
      <div className="w-full px-6 sm:px-10 md:px-16 lg:px-20 max-w-frame mx-auto">
        <div className="max-w-3xl mb-16 reveal">
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight uppercase mb-4">
            {t('Layanan Kami', 'Services')}
          </h2>
          <p className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed">
            {t(
              'Layanan rancang bangun untuk hunian dan bangunan komersial, dikerjakan dengan disiplin teknik sipil dan pengawasan lapangan langsung.',
              'Design and build services for residential and commercial architecture, delivered with civil engineering discipline and direct on-site supervision.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 mb-20">
          {services.map((srv) => (
            <ServiceCardWithCarousel key={srv.category} srv={srv} />
          ))}
        </div>

        <div className="pt-14 border-t border-white/[0.08] flex justify-center">
          <Link
            href="/services"
            className="group relative after:absolute after:-inset-y-3 after:inset-x-0 after:content-[''] inline-flex items-center gap-2 border-b border-white/25 hover:border-amber-400 pb-1 text-neutral-200 hover:text-amber-400 font-mono text-xs uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <span>{t('Layanan & Alur Kerja 7 Tahap', 'Services & 7-Stage Methodology')}</span>
            <LuArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** How many projects are stacked on the homepage; the rest are on /projects. */
const HOME_PROJECTS = 5;

export function ProjectsSection({ anchorId = 'projects' }: { anchorId?: string }) {
  const { lang, t } = useLanguage();
  const { projects } = useSiteContent();

  return (
    <section id={anchorId} className="w-full scroll-mt-20 border-b border-white/[0.08] bg-black py-24 md:py-32">
      <div className="mx-auto w-full max-w-frame px-6 sm:px-10 md:px-16 lg:px-20">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 reveal">
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl lg:text-7xl">
            {t('Proyek', 'Projects')}
          </h2>
          <Link
            href="/projects"
            className="group relative after:absolute after:-inset-y-3 after:inset-x-0 after:content-[''] inline-flex items-center gap-2 border-b border-white/25 pb-1 text-sm font-semibold text-neutral-200 transition-colors hover:border-amber-400 hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <span>{t(`Lihat Semua ${projects.length} Proyek`, `View All ${projects.length} Projects`)}</span>
            <LuArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Each panel sticks a little lower than the one before, so the project underneath keeps its top edge. */}
        <ul className="space-y-8">
          {projects.slice(0, HOME_PROJECTS).map((project, i) => (
            <li key={project.slug} className="sticky" style={{ top: `calc(5.25rem + ${i * 0.7}rem)` }}>
              <Link
                href={`/projects/${project.slug}`}
                className="group grid h-[min(76svh,46rem)] grid-rows-[1fr_auto] border border-white/15 bg-[#0d0d0c] transition-colors duration-500 ease-expo hover:border-amber-400/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 lg:grid-cols-12 lg:grid-rows-1"
              >
                <div className="relative overflow-hidden bg-neutral-900 lg:col-span-8">
                  <Image
                    src={project.img}
                    alt={`${project.title}, ${project.location.trim()}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 960px"
                    className="object-cover transition-transform duration-[1200ms] ease-expo group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-4 lg:p-10">
                  <p className="text-sm leading-relaxed text-neutral-300">
                    {(lang === 'en' && project.categoryEn) || project.category}
                    <span className="block text-neutral-400">{project.location}</span>
                  </p>
                  <div>
                    <h3 className="mb-4 font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-white lg:text-5xl">
                      {project.title}
                    </h3>
                    <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-neutral-300 sm:text-base lg:line-clamp-5">
                      {(lang === 'en' && project.descEn) || project.desc}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400">
                      {t('Lihat proyek', 'View project')}
                      <LuArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ContactSection({ anchorId = 'contact' }: { anchorId?: string }) {
  const { t } = useLanguage();
  const { contact, waLink, pageHeroes } = useSiteContent();
  const heroCopy = pageHeroes?.contact || DEFAULT_PAGE_HEROES.contact;

  return (
    <section id={anchorId} className="py-28 md:py-36 bg-[#000000] border-t border-white/[0.08] scroll-mt-20 w-full">
      <div className="w-full px-6 sm:px-10 md:px-16 lg:px-20 max-w-frame mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-6 reveal">
            <h2 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-extrabold text-white tracking-tight uppercase leading-[0.92] mb-6">
              {t(heroCopy.titleId, heroCopy.titleEn)}
            </h2>
            <div className="w-24 h-[1.5px] bg-white/25 mb-8" />
            <p className="font-sans text-base sm:text-lg md:text-xl text-neutral-300 font-light leading-relaxed max-w-md">
              {t(
                heroCopy.ledeId,
                heroCopy.ledeEn
              )}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-10 reveal">
            <div className="pb-6 border-b border-white/10">
              <ModernWwLogo variant="full" size="lg" />
            </div>

            <div>
              <h3 className="font-mono text-xs font-bold text-neutral-400 uppercase tracking-[0.25em] mb-4">
                {t('KONSULTASI & TANYA JAWAB', 'FOR INQUIRIES')}
              </h3>
              <div className="space-y-1 font-sans text-base sm:text-lg">
                <div>
                  {contact.email ? (
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-white hover:text-amber-400 transition-colors font-serif tracking-wide flex min-h-11 items-center"
                    >
                      {contact.email}
                    </a>
                  ) : (
                    <span className="text-neutral-400 font-serif tracking-wide block">
                      {contact.emailLabel}
                    </span>
                  )}
                </div>
                <div>
                  {contact.whatsapp ? (
                    <a
                      href={waLink(t('Halo Wonderful Works Construction, saya ingin konsultasi rancang bangun.', 'Hello Wonderful Works Construction, I would like to consult on a design & build project.'))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-amber-400 transition-colors font-mono tracking-wider flex min-h-11 items-center"
                    >
                      {contact.whatsappLabel}
                    </a>
                  ) : (
                    <span className="text-neutral-400 font-mono tracking-wider block">
                      {contact.whatsappLabel}
                    </span>
                  )}
                </div>
                <div>
                  <a
                    href={contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 hover:text-white transition-colors font-mono text-base tracking-wider inline-flex min-h-11 items-center gap-2"
                  >
                    <FaInstagram className="w-4 h-4" />
                    <span>{contact.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 text-sm font-mono">
              <div>
                <div className="text-white font-bold mb-1 flex items-center gap-2 uppercase">
                  <LuMapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{contact.studio.name || 'OFFICE'}</span>
                </div>
                <address className="text-neutral-400 leading-relaxed not-italic">
                  {contact.studio.lines.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </address>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <Link
                href="/contact"
                className="group px-8 py-4 rounded-none bg-white text-black hover:bg-amber-400 font-mono text-sm font-bold uppercase tracking-widest transition-all duration-300 ease-expo inline-flex items-center justify-center gap-2 min-h-[48px] active:scale-[0.98] shadow-lg w-full sm:w-auto"
              >
                <span>{t('Hubungi Kami', 'Contact Us')}</span>
                <LuArrowUpRight className="w-4 h-4 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              {contact.whatsapp && (
                <a
                  href={waLink(t('Halo Wonderful Works Construction, saya ingin konsultasi rancang bangun.', 'Hello Wonderful Works Construction, I would like to consult on a design & build project.'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-none border border-white/20 hover:border-white text-white font-mono text-sm uppercase tracking-widest transition-all duration-300 ease-expo inline-flex items-center justify-center gap-2 min-h-[48px] active:scale-[0.98] w-full sm:w-auto"
                >
                  <LuPhone className="w-4 h-4 text-amber-400" />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
