'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BuildScene } from '@/components/home/BuildScene';
import { useLanguage } from '@/context/LanguageContext';
import { useSiteContent } from '@/context/SiteContentContext';

const STAGES = 7;

/** The workflow: the steps scroll past a pinned house that is built up to the step being read. */
export function BuildSequence({ anchorId, title, footer }: { anchorId: string; title: string; footer?: ReactNode }) {
  const { lang, t } = useLanguage();
  const { methodology } = useSiteContent();
  const listRef = useRef<HTMLOListElement>(null);
  // The finished house is what the server sends, and what stays without JavaScript.
  const [active, setActive] = useState(STAGES - 1);

  useEffect(() => {
    const items = [...(listRef.current?.children ?? [])];
    const observer = new IntersectionObserver(
      (entries) => {
        const entered = entries.find((entry) => entry.isIntersecting);
        if (entered) setActive(items.indexOf(entered.target));
        // First report, with the section still further down: start from the empty plot.
        else if (entries.length === items.length && entries[0].boundingClientRect.top > 0) setActive(0);
      },
      { rootMargin: '-55% 0px -44% 0px' },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [methodology.length]);

  return (
    <section id={anchorId} className="border-b border-white/[0.08] bg-[#050505] scroll-mt-20 w-full py-24 md:py-32">
      <div className="w-full px-6 sm:px-10 md:px-16 lg:px-20 max-w-frame mx-auto">
        <div className="max-w-4xl reveal">
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight uppercase leading-[0.95] mb-6">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
            {t(
              'Dari survei lokasi hingga serah terima dan masa pemeliharaan, seluruh alur kerja dikerjakan secara transparan.',
              'From initial site survey to key handover and warranty maintenance, every stage is transparently managed.',
            )}
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-16">
          <div className="sticky top-[68px] z-10 -mx-6 h-[38svh] bg-[#050505] px-6 py-3 sm:-mx-10 lg:top-24 lg:col-span-7 lg:mx-0 lg:h-[calc(100svh-8rem)] lg:px-0">
            <BuildScene
              stage={Math.min(active + 1, STAGES)}
              budgetLabels={lang === 'en' ? ['Foundation', 'Walls', 'Roof', 'Finishing'] : ['Pondasi', 'Dinding', 'Atap', 'Finishing']}
            />
          </div>

          <ol ref={listRef} className="lg:col-span-5 lg:pb-[22svh] lg:pt-[18svh]">
            {methodology.map((step, i) => (
              <li
                key={step.step}
                data-active={i === active}
                className="group flex min-h-[44svh] flex-col justify-center border-l-2 border-white/10 pl-6 transition-colors duration-500 ease-expo data-[active=true]:border-amber-400 sm:pl-10 lg:min-h-[52svh]"
              >
                <span className="mb-3 text-lg font-bold tabular-nums text-amber-400">{step.step}</span>
                <h3 className="mb-3 font-display text-2xl font-bold tracking-tight text-neutral-300 transition-colors duration-500 group-data-[active=true]:text-white sm:text-4xl">
                  {lang === 'en' && step.titleEn ? step.titleEn : step.title}
                </h3>
                <p className="mb-5 max-w-[52ch] text-base leading-relaxed text-neutral-300 sm:text-lg">
                  {lang === 'en' && step.enDesc ? step.enDesc : step.idDesc}
                </p>
                <p className="text-sm text-neutral-400">
                  <span className="font-semibold text-neutral-200">{t('Dokumen: ', 'You receive: ')}</span>
                  {lang === 'en' && step.deliverableEn ? step.deliverableEn : step.deliverable}
                </p>
              </li>
            ))}
          </ol>
        </div>
        {footer}
      </div>
    </section>
  );
}
