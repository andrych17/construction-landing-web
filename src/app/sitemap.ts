import { MetadataRoute } from 'next';
import { getProjects } from '@/lib/content';
import { LOCALES } from '@/lib/locale';
import { absoluteUrl, pageAlternates } from '@/lib/seo';

export const revalidate = 300;

/**
 * Every public page in both languages, each listing the other through hreflang.
 * No lastModified: we do not track when a page changed, and Google stops trusting dates that move on every request.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const pages: { path: string; images?: string[] }[] = [
    ...['/', '/projects', '/services', '/about', '/contact'].map((path) => ({ path })),
    ...projects.map((project) => ({
      path: `/projects/${project.slug}`,
      images: [project.img, ...(project.gallery ?? [])].map(absoluteUrl),
    })),
  ];

  return pages.flatMap(({ path, images }) =>
    LOCALES.map((lang) => {
      const { canonical, languages } = pageAlternates(lang, path);
      return { url: canonical, alternates: { languages }, images };
    }),
  );
}
