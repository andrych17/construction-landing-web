import type { Metadata } from 'next';
import { SiteDocument } from '@/components/SiteDocument';
import { ICONS, SITE_TITLE } from '@/lib/seo';

export const metadata: Metadata = {
  title: SITE_TITLE.id,
  icons: ICONS,
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="id">{children}</SiteDocument>;
}
