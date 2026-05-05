import { db } from '@/lib/db';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import MessagesManager from '@/components/admin/MessagesManager';

export const dynamic = 'force-dynamic';

export default async function AdminMessagesPage() {
  const list = db().consultations.all();
  list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div>
      <AdminPageHeader
        title="Pesan Konsultasi"
        description="Kelola permintaan konsultasi yang masuk dari formulir publik."
        breadcrumbs={[{ href: '/admin', label: 'Admin' }, { label: 'Pesan' }]}
      />
      <MessagesManager initial={list} />
    </div>
  );
}
