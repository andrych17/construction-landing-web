import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('/services', {
  id: {
    title: 'Services',
    description:
      'Layanan rumah tinggal dan bangunan komersial Wonderful Works Construction, dengan alur kerja 10 tahap dari konsultasi awal sampai masa garansi.',
  },
  en: {
    title: 'Services',
    description:
      'Residential and commercial building services by Wonderful Works Construction, with one workflow from the first consultation to the warranty period.',
  },
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
