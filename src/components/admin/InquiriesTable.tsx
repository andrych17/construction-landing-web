'use client';

import { useState } from 'react';
import type { Inquiry } from '@prisma/client';
import { LuMessageCircle, LuTrash2 } from 'react-icons/lu';
import { DataTable, type ColumnDef } from '@/components/admin/ui/DataTable';
import { ConfirmationModal } from '@/components/admin/ui/ConfirmationModal';
import { useToast } from '@/components/admin/ui/Toast';

const dateTime = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Jakarta' });

/** wa.me wants the number with its country code; visitors usually type 08… */
const waNumber = (phone: string) => phone.replace(/\D/g, '').replace(/^0/, '62');

export function InquiriesTable({ inquiries }: { inquiries: Inquiry[] }) {
  const toast = useToast();
  const [data, setData] = useState(inquiries);
  const [deleting, setDeleting] = useState<Inquiry | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const confirmDelete = async () => {
    if (!deleting) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/inquiries/${deleting.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      setData((prev) => prev.filter((item) => item.id !== deleting.id));
      setDeleting(null);
    } catch {
      toast.error('Gagal menghapus pesan.');
    } finally {
      setIsDeleting(false);
    }
  };

  const columns: ColumnDef<Inquiry>[] = [
    {
      header: 'Masuk',
      accessorKey: 'createdAt',
      sortable: true,
      className: 'whitespace-nowrap text-xs text-slate-500',
      cell: (row) => dateTime.format(new Date(row.createdAt)),
    },
    {
      header: 'Nama & Nomor',
      accessorKey: 'name',
      sortable: true,
      cell: (row) => (
        <>
          <p className="font-bold text-slate-900">{row.name}</p>
          <p className="text-xs text-slate-500 mt-0.5">{row.phone}</p>
        </>
      ),
    },
    {
      header: 'Proyek',
      accessorKey: 'projectType',
      sortable: true,
      cell: (row) => (
        <>
          <p>{row.projectType}</p>
          <p className="text-xs text-slate-500 mt-0.5">{row.city || '-'}</p>
        </>
      ),
    },
    {
      header: 'Catatan',
      cell: (row) => <p className="min-w-48 max-w-md whitespace-pre-wrap break-words">{row.notes || '-'}</p>,
    },
    {
      header: 'Aksi',
      align: 'right',
      cell: (row) => (
        <div className="flex items-center justify-end gap-1">
          <a
            href={`https://wa.me/${waNumber(row.phone)}`}
            target="_blank"
            rel="noreferrer"
            title="Balas lewat WhatsApp"
            aria-label={`Balas ${row.name} lewat WhatsApp`}
            className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
          >
            <LuMessageCircle className="w-4 h-4" />
          </a>
          <button
            type="button"
            title="Hapus Pesan"
            aria-label={`Hapus pesan dari ${row.name}`}
            onClick={() => setDeleting(row)}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
          >
            <LuTrash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <DataTable
        columns={columns}
        data={data}
        searchPlaceholder="Cari nama, nomor, atau kota…"
        searchKeys={['name', 'phone', 'city', 'projectType', 'notes']}
        getItemId={(item) => item.id}
        emptyTitle="Belum Ada Pesan"
        emptyDescription="Isian formulir kontak akan muncul di sini."
      />
      <ConfirmationModal
        open={!!deleting}
        title="Hapus Pesan?"
        description={`Pesan dari "${deleting?.name}" akan dihapus permanen.`}
        confirmLabel="Ya, Hapus Pesan"
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
        isConfirming={isDeleting}
        destructive
      />
    </>
  );
}
