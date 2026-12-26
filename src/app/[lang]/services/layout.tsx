import { pageMetadata } from '@/lib/seo';

export const generateMetadata = pageMetadata('/services', {
  id: {
    title: 'Jasa Bangun Rumah dan Bangunan Komersial di Surabaya',
    description:
      'Jasa rancang bangun rumah tinggal, kantor, showroom, ruko, dan gudang di Surabaya, Sidoarjo, dan Gresik, dengan alur kerja 7 tahap dari survei lokasi sampai masa garansi.',
  },
  en: {
    title: 'Home and Commercial Building Services in Surabaya',
    description:
      'Design and build services for homes, offices, showrooms, shophouses, and warehouses in Surabaya, Sidoarjo, and Gresik, in 7 stages from site survey to warranty.',
  },
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
