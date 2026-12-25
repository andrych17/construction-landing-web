import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth';
import { AdminShell } from '@/components/admin/AdminShell';
import { EditorLanguageProvider } from '@/context/LanguageContext';
import { SiteContentProvider } from '@/context/SiteContentContext';
import { getAllSiteContent } from '@/lib/content';

export const dynamic = 'force-dynamic';
export const metadata = { robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  return (
    <SiteContentProvider data={await getAllSiteContent()}>
      <EditorLanguageProvider>
        <AdminShell session={session}>{children}</AdminShell>
      </EditorLanguageProvider>
    </SiteContentProvider>
  );
}
