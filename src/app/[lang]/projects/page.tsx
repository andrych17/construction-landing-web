import { PageCanvas } from '@/components/pages/PageCanvas';
import { getPageLayout, getProjects } from '@/lib/content';
import type { LangProps, Locale } from '@/lib/locale';
import { JsonLd, pageUrl } from '@/lib/seo';

export default async function ProjectsPage({ params }: LangProps) {
  const lang = (await params).lang as Locale;
  const [data, projects] = await Promise.all([getPageLayout('projects'), getProjects()]);
  return (
    <>
      <JsonLd
        data={[
          {
            '@type': 'ItemList',
            itemListElement: projects.map((project, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: project.title,
              url: pageUrl(lang, `/projects/${project.slug}`),
            })),
          },
        ]}
      />
      <PageCanvas page="projects" data={data} />
    </>
  );
}
