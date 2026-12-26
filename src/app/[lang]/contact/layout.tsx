import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('/contact', {
  id: {
    title: 'Kontak dan Konsultasi',
    description:
      'Hubungi Wonderful Works Construction untuk konsultasi desain dan konstruksi rumah tinggal atau bangunan komersial di Surabaya, Sidoarjo, dan Gresik.',
  },
  en: {
    title: 'Contact',
    description:
      'Contact Wonderful Works Construction about designing and building a home or commercial building in Surabaya, Sidoarjo, or Gresik, Indonesia.',
  },
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
