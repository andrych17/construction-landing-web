'use client';

import Image from 'next/image';
import { LuArrowUpRight, LuPhone } from 'react-icons/lu';
import Link from '@/components/navigation/LocaleLink';
import { PageFrame } from '@/components/pages/PageCanvas';
import { useLanguage } from '@/context/LanguageContext';
import { useSiteContent } from '@/context/SiteContentContext';

/** A project's own page: photos next to a short story. The client asked for no specification table here. */
export function ProjectStory({ slug }: { slug: string }) {
  const { lang, t } = useLanguage();
  const { projects, waLink } = useSiteContent();
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) return null;

  const next = projects[(index + 1) % projects.length];
  const place = project.location.trim();
  const category = (lang === 'en' && project.categoryEn) || project.category;
  const photos = [project.img, ...(project.gallery ?? []).filter((url) => url !== project.img)];

  return (
    <PageFrame>
      <article className="mx-auto w-full max-w-frame px-6 pb-24 pt-32 sm:px-10 md:px-16 lg:px-20 lg:pb-32 lg:pt-40">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-neutral-400">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="inline-flex min-h-11 items-center transition-colors hover:text-amber-400">{t('Beranda', 'Home')}</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/projects" className="inline-flex min-h-11 items-center transition-colors hover:text-amber-400">{t('Proyek', 'Projects')}</Link>
            </li>
          </ol>
        </nav>

        <h1 className="mb-10 font-display text-[clamp(2.75rem,8.4vw,8.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-white lg:mb-14">
          <span className="line-mask">
            <span>{project.title}</span>
          </span>
        </h1>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-8">
            {photos.map((url, i) => (
              <div key={url} className={`relative aspect-[4/3] overflow-hidden bg-neutral-900 ${i > 0 ? 'media-reveal' : ''}`}>
                <Image
                  src={url}
                  alt={i === 0 ? `${project.title}, ${category}, ${place}` : `${project.title}, ${t('foto', 'photo')} ${i + 1}`}
                  fill
                  priority={i === 0}
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  sizes="(max-width: 1024px) 100vw, 960px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="mb-8 text-lg leading-relaxed text-neutral-100 lg:text-xl">{(lang === 'en' && project.descEn) || project.desc}</p>
              <dl className="mb-10 space-y-4 border-t border-white/15 pt-6 text-base">
                <div>
                  <dt className="text-sm text-neutral-400">{t('Lokasi', 'Location')}</dt>
                  <dd className="text-white">{place}</dd>
                </div>
                <div>
                  <dt className="text-sm text-neutral-400">{t('Jenis bangunan', 'Building type')}</dt>
                  <dd className="text-white">{category}</dd>
                </div>
              </dl>
              <a
                href={waLink(
                  t(
                    `Halo Wonderful Works Construction, saya melihat proyek "${project.title}" dan ingin konsultasi proyek serupa.`,
                    `Hello Wonderful Works Construction, I saw your project "${project.title}" and would like to discuss a similar one.`,
                  ),
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 bg-amber-500 px-7 py-4 text-sm font-bold text-black transition-colors duration-300 ease-expo hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
              >
                <LuPhone className="h-4 w-4" />
                {t('Konsultasi proyek serupa', 'Discuss a similar project')}
              </a>
            </div>
          </div>
        </div>
      </article>

      {next && next.slug !== project.slug && (
        <Link
          href={`/projects/${next.slug}`}
          className="group relative block overflow-hidden border-t border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400"
        >
          <Image src={next.img} alt="" fill sizes="100vw" className="object-cover opacity-30 transition-[opacity,scale] duration-[1200ms] ease-expo group-hover:scale-[1.03] group-hover:opacity-50" />
          <div className="relative mx-auto w-full max-w-frame px-6 py-20 sm:px-10 md:px-16 lg:px-20 lg:py-32">
            <p className="mb-3 text-base text-neutral-200">{t('Proyek berikutnya', 'Next project')}</p>
            <p className="flex items-end gap-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
              {next.title}
              <LuArrowUpRight className="h-[0.8em] w-[0.8em] shrink-0 text-amber-400 transition-transform duration-500 ease-expo group-hover:-translate-y-1 group-hover:translate-x-1" />
            </p>
          </div>
        </Link>
      )}
    </PageFrame>
  );
}
