import type { Metadata } from 'next';
import { SiteDocument } from '@/components/SiteDocument';
import { NotFoundMessage } from '@/components/NotFoundMessage';
import { ICONS } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Halaman tidak ditemukan | Wonderful Works Construction',
  icons: ICONS,
  robots: { index: false },
};

// One static page for every unknown address.
export default function NotFound() {
  return (
    <SiteDocument lang="id">
      <NotFoundMessage />
    </SiteDocument>
  );
}
