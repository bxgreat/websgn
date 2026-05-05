import { db } from '@/lib/db';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import CategoriesManager from '@/components/admin/CategoriesManager';

export const dynamic = 'force-dynamic';

export default async function AdminCategoriesPage() {
  const { categories, books } = db();
  const all = categories.all();
  const counts = new Map<string, number>();
  for (const b of books.all()) {
    counts.set(b.categoryId, (counts.get(b.categoryId) ?? 0) + 1);
  }
  const list = all.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    description: c.description,
    bookCount: counts.get(c.id) ?? 0,
  }));
  list.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div>
      <AdminPageHeader
        title="Kelola Kategori"
        description="Atur klasifikasi buku. Kategori yang masih dipakai tidak bisa dihapus."
        breadcrumbs={[{ href: '/admin', label: 'Admin' }, { label: 'Kategori' }]}
      />
      <CategoriesManager initial={list} />
    </div>
  );
}
