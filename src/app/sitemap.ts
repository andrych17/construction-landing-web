import { MetadataRoute } from 'next';
import { LOCALES } from '@/lib/locale';
import { pageAlternates } from '@/lib/seo';

/** Every public page in both languages, each listing the other through hreflang. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes = [
    { path: '/', changeFrequency: 'weekly' as const, priority: 1.0 },
    { path: '/projects', changeFrequency: 'weekly' as const, priority: 0.9 },
    { path: '/services', changeFrequency: 'monthly' as const, priority: 0.85 },
    { path: '/about', changeFrequency: 'monthly' as const, priority: 0.8 },
    { path: '/contact', changeFrequency: 'monthly' as const, priority: 0.8 },
  ];

  return routes.flatMap(({ path, changeFrequency, priority }) =>
    LOCALES.map((lang) => {
      const { canonical, languages } = pageAlternates(lang, path);
      return { url: canonical, lastModified, changeFrequency, priority, alternates: { languages } };
    }),
  );
}
