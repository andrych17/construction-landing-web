import { db } from '@/lib/db';
import { InquiriesTable } from '@/components/admin/InquiriesTable';

export const dynamic = 'force-dynamic';

export default async function AdminInquiriesPage() {
  const inquiries = await db.inquiry.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Pesan Masuk</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Isian formulir di halaman Kontak, termasuk dari pengunjung yang tidak jadi mengirim WhatsApp.
        </p>
      </div>
      <InquiriesTable inquiries={inquiries} />
    </div>
  );
}
