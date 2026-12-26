import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { ProjectStory } from '@/components/pages/project-story';
import { findMovedSlug, getProjects } from '@/lib/content';
import { localePath, type Locale } from '@/lib/locale';
import { absoluteUrl, BUSINESS_ID, JsonLd, openGraph, pageAlternates, pageUrl } from '@/lib/seo';

type Props = { params: Promise<{ lang: string; slug: string }> };

// Projects come from the CMS: a page is rendered on its first visit and then cached like the other pages.
export const generateStaticParams = () => [];

async function load({ params }: Props) {
  const { lang, slug } = await params;
  const project = (await getProjects()).find((item) => item.slug === slug);
  if (!project) {
    const moved = await findMovedSlug(slug);
    if (moved) permanentRedirect(localePath(lang as Locale, `/projects/${moved}`));
    notFound();
  }
  const en = lang === 'en';
  return {
    lang: lang as Locale,
    project,
    path: `/projects/${slug}`,
    place: project.location.trim(),
    category: (en && project.categoryEn) || project.category,
    description: (en && project.descEn) || project.desc,
  };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang, project, path, place, category, description } = await load(props);
  const title = `${project.title}: ${category}, ${place}`;
  return {
    title,
    description,
    alternates: pageAlternates(lang, path),
    openGraph: { ...openGraph(lang, path, title, description), images: [{ url: absoluteUrl(project.img), alt: project.title }] },
    twitter: { card: 'summary_large_image', title, description, images: [absoluteUrl(project.img)] },
  };
}

export default async function ProjectPage(props: Props) {
  const { lang, project, path, place, category, description } = await load(props);
  const url = pageUrl(lang, path);
  const crumbs = [
    [lang === 'en' ? 'Home' : 'Beranda', '/'],
    [lang === 'en' ? 'Projects' : 'Proyek', '/projects'],
    [project.title, path],
  ];

  return (
    <>
      <JsonLd
        data={[
          {
            '@type': 'CreativeWork',
            '@id': `${url}#project`,
            name: project.title,
            url,
            description,
            genre: category,
            inLanguage: lang === 'en' ? 'en-US' : 'id-ID',
            image: [project.img, ...(project.gallery ?? [])].map(absoluteUrl),
            locationCreated: { '@type': 'Place', name: place, address: place },
            creator: { '@id': BUSINESS_ID },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: crumbs.map(([name, to], i) => ({ '@type': 'ListItem', position: i + 1, name, item: pageUrl(lang, to) })),
          },
        ]}
      />
      <ProjectStory slug={project.slug} />
    </>
  );
}
