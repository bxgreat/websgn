import { db } from '@/lib/db';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import BookForm from '@/components/admin/BookForm';

export const dynamic = 'force-dynamic';

export default async function NewBookPage() {
  const { categories } = db();
  const cats = categories.all();
  cats.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div>
      <AdminPageHeader
        title="Tambah Buku Baru"
        description="Lengkapi data buku. Buku draft tidak akan tampil di publik sampai Anda mengubah statusnya menjadi Terbit."
        breadcrumbs={[
          { href: '/admin', label: 'Admin' },
          { href: '/admin/books', label: 'Buku' },
          { label: 'Tambah' },
        ]}
      />
      <BookForm mode="create" categories={cats} />
    </div>
  );
}
