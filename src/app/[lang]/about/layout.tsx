import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('/about', {
  id: {
    title: 'About Us',
    description:
      'Filosofi desain dan profil founder Wonderful Works Construction, studio rancang bangun di Surabaya.',
  },
  en: {
    title: 'About Us',
    description:
      'Design philosophy and founder profile of Wonderful Works Construction, a design and build studio in Surabaya, Indonesia.',
  },
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
