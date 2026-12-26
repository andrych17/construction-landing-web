import { getAllSiteContent } from '@/lib/content';
import { LOCALES } from '@/lib/locale';
import { pageUrl, SITE } from '@/lib/seo';

export const dynamic = 'force-static';
export const revalidate = 300;

/** Summary of the site for AI engines (llmstxt.org), written from the same CMS data as the pages. */
export async function GET() {
  const { contact, services, methodology, projects, founders, about } = await getAllSiteContent();
  const line = (text: string) => text.replace(/\s+/g, ' ').trim();

  const body = `# Wonderful Works Construction

> ${line(about.homeParagraphEn)}

- Also known as: Wonderful Works, ww.cons
- Office: ${contact.studio.lines.join(', ')}
- WhatsApp: ${contact.whatsappLabel}
- Email: ${contact.email}
- Instagram: ${contact.instagram}
- Service area: Surabaya, Sidoarjo, Gresik (East Java, Indonesia)
${founders.map((founder) => `- ${founder.roleEn ?? founder.role}: ${founder.name}`).join('\n')}

## Pages

- [Home](${pageUrl('en', '/')}): overview, workflow and selected projects
- [Services](${pageUrl('en', '/services')}): residential and commercial design and build
- [Projects](${pageUrl('en', '/projects')}): portfolio
- [About](${pageUrl('en', '/about')}): studio and founder
- [Contact](${pageUrl('en', '/contact')}): office, WhatsApp and consultation form
- [Bahasa Indonesia](${SITE}): the same pages in Indonesian

## Services

${services.map((service) => `- ${service.categoryEn || service.category}: ${line(service.descEn || service.desc)} Types: ${(service.typesEn || service.types).join(', ')}.`).join('\n')}

## Workflow

${methodology.map((step, i) => `${i + 1}. ${step.titleEn || step.title}: ${line(step.enDesc || step.idDesc)}`).join('\n')}

## Projects

${projects.map((project) => `- [${project.title}](${pageUrl('en', `/projects/${project.slug}`)}): ${project.categoryEn || project.category}, ${project.location.trim()}. ${line(project.descEn || project.desc)}`).join('\n')}

## Optional

- [Sitemap](${SITE}/sitemap.xml): every page in ${LOCALES.length} languages
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
