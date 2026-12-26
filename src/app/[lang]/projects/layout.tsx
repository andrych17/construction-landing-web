import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('/projects', {
  id: {
    title: 'Portofolio Proyek',
    description:
      'Portofolio proyek Wonderful Works Construction: rumah tinggal, showroom, dan gedung komersial.',
  },
  en: {
    title: 'Projects',
    description:
      'Projects by Wonderful Works Construction in Indonesia: homes, showrooms, and commercial buildings.',
  },
});

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
