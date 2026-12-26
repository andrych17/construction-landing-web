'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { LuArrowUpRight } from 'react-icons/lu';
import HeroMedia from '@/components/ui/HeroMedia';
import Link from '@/components/navigation/LocaleLink';
import { DEFAULT_PAGE_HEROES } from '@/data/siteData';
import { useLanguage } from '@/context/LanguageContext';
import { useSiteContent } from '@/context/SiteContentContext';
import { filled } from '@/components/pages/copy';

type Copy = { anchorId?: string; titleId?: string; titleEn?: string; ledeId?: string; ledeEn?: string };

export function ProjectsHeroSection({ anchorId = 'hero', titleId, titleEn, ledeId, ledeEn }: Copy) {
  const { t } = useLanguage();
  const { hero, pageHeroes } = useSiteContent();
  const heroCopy = pageHeroes?.projects || DEFAULT_PAGE_HEROES.projects;

  return (
    <section id={anchorId} className="relative pt-36 pb-20 md:pt-44 md:pb-28 border-b border-white/[0.08] overflow-hidden">
      <HeroMedia
        src={hero.projects.video || undefined}
        poster={hero.projects.poster}
        alt={t(hero.projects.alt, hero.projects.altEn)}
        priority
      />

      <div className="relative z-10 w-full px-6 sm:px-10 md:px-16 lg:px-20 max-w-frame mx-auto text-center">
        <div className="reveal-load">
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-extrabold text-white tracking-tight uppercase leading-[0.95] mb-6">
            {t(filled(titleId, heroCopy.titleId), filled(titleEn, heroCopy.titleEn))}
          </h1>
          <div className="w-20 h-[1.5px] bg-white/25 mx-auto mb-6" />
          <p className="text-base sm:text-xl text-amber-400 font-medium leading-relaxed max-w-2xl mx-auto">
            {t(
              filled(ledeId, heroCopy.ledeId),
              filled(ledeEn, heroCopy.ledeEn)
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

export function ProjectsCatalogSection({ anchorId = 'catalog' }: Copy) {
  const { lang, t } = useLanguage();
  const { projects } = useSiteContent();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const categories = [
    { key: 'ALL', labelId: 'SEMUA', labelEn: 'ALL' },
    { key: 'RESIDENTIAL', labelId: 'RESIDENSIAL', labelEn: 'RESIDENTIAL' },
    { key: 'COMMERCIAL', labelId: 'KOMERSIAL', labelEn: 'COMMERCIAL' },
  ];
  const filteredProjects = projects.filter((p) => {
    if (selectedCategory === 'ALL') return true;
    const cat = p.category.toLowerCase();
    if (selectedCategory === 'RESIDENTIAL') {
      return (
        cat.includes('residence') ||
        cat.includes('house') ||
        cat.includes('residential') ||
        cat.includes('sanctuary') ||
        cat.includes('estate') ||
        cat.includes('villa')
      );
    }
    if (selectedCategory === 'COMMERCIAL') {
      return (
        cat.includes('commercial') ||
        cat.includes('office') ||
        cat.includes('corporate') ||
        cat.includes('showroom') ||
        cat.includes('billiard') ||
        cat.includes('gate') ||
        cat.includes('infrastructure') ||
        cat.includes('warehouse') ||
        cat.includes('pergudangan')
      );
    }
    return true;
  });
  return (
    <>
    <section id={anchorId} className="py-8 border-b border-white/[0.08] bg-[#050505] md:sticky md:top-[72px] z-30 backdrop-blur-md">
      <div className="w-full px-6 sm:px-10 md:px-16 lg:px-20 max-w-frame mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setSelectedCategory(cat.key)}
              aria-pressed={selectedCategory === cat.key}
              className={`px-5 py-2.5 rounded-full border transition-all cursor-pointer min-h-11 font-mono tracking-widest ${
                selectedCategory === cat.key
                  ? 'border-amber-400 bg-amber-400 text-black font-bold shadow-md'
                  : 'border-white/10 text-neutral-400 hover:text-white hover:border-white/30 bg-black/40'
              }`}
            >
              {t(cat.labelId, cat.labelEn)}
            </button>
          ))}
        </div>

        <div className="font-mono text-xs text-neutral-400 tracking-widest uppercase">
          {filteredProjects.length} {t('PROYEK', 'PROJECTS')}
        </div>
      </div>
    </section>

    {/* 3. ARCHITECTURAL GALLERY GRID */}
    <section className="py-20 md:py-28 w-full bg-[#000000]">
      <div className="w-full px-6 sm:px-10 md:px-16 lg:px-20 max-w-frame mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {filteredProjects.map((proj) => (
            <Link
              key={proj.slug}
              href={`/projects/${proj.slug}`}
              className="group rounded-none bg-[#0a0a0a] border border-white/10 hover:border-amber-400/80 p-5 transition-all duration-500 ease-expo flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 reveal"
            >
              <div>
                <div className="relative aspect-[4/3] w-full rounded-none overflow-hidden bg-black mb-5 border border-white/10">
                  <Image
                    src={proj.img}
                    alt={`${proj.title}, ${proj.location.trim()}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-expo brightness-100 contrast-[1.02]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 group-hover:opacity-10 transition-opacity" />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-none bg-black/75 backdrop-blur-md border border-white/15 font-mono text-xs tracking-widest text-neutral-400 uppercase shadow-md">
                    {(lang === 'en' && proj.categoryEn) ? proj.categoryEn : proj.category}
                  </div>
                </div>

                <div className="flex justify-between items-baseline mb-3">
                  <h2 className="font-display text-2xl text-white group-hover:text-amber-400 transition-colors uppercase font-bold tracking-tight">
                    {proj.title}
                  </h2>
                  <span className="font-mono text-xs text-neutral-400">{proj.location}</span>
                </div>

                <p className="text-sm sm:text-base text-neutral-400 leading-relaxed font-light line-clamp-2 mb-6 font-sans">
                  {(lang === 'en' && proj.descEn) ? proj.descEn : proj.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-neutral-400">
                <span>{t('LIHAT DETAIL PROYEK', 'VIEW PROJECT DETAILS')}</span>
                <span className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-black text-amber-400 transition-all">
                  <LuArrowUpRight className="w-4 h-4 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
