import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('/about', {
  id: {
    title: 'Tentang Kami',
    description:
      'Profil Wonderful Works Construction, studio rancang bangun di Surabaya, dan pendirinya, Alvin Indrajaya Setia, S.T.',
  },
  en: {
    title: 'About Us',
    description:
      'Profile of Wonderful Works Construction, a design and build studio in Surabaya, Indonesia, and its founder, Alvin Indrajaya Setia.',
  },
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
