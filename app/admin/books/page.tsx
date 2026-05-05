import Link from 'next/link';
import { db } from '@/lib/db';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import BooksTable from '@/components/admin/BooksTable';

export const dynamic = 'force-dynamic';

export default async function AdminBooksPage() {
  const { books, categories } = db();
  const cats = categories.all();
  const list = books.all().map((b) => ({
    id: b.id,
    slug: b.slug,
    title: b.title,
    author: b.author,
    categoryId: b.categoryId,
    category: cats.find((c) => c.id === b.categoryId)?.name ?? 'Tanpa Kategori',
    publishedYear: b.publishedYear,
    price: b.price,
    status: b.status,
    coverUrl: b.coverUrl,
    coverGradient: b.coverGradient,
    coverTextColor: b.coverTextColor,
    updatedAt: b.updatedAt,
  }));
  list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return (
    <div>
      <AdminPageHeader
        title="Kelola Buku"
        description="Tambah, ubah, atau hapus buku dalam katalog."
        breadcrumbs={[{ href: '/admin', label: 'Admin' }, { label: 'Buku' }]}
        actions={
          <Link href="/admin/books/new" className="btn-gold !py-2.5 !text-xs">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Tambah Buku
          </Link>
        }
      />
      <BooksTable books={list} categories={cats.map((c) => ({ id: c.id, name: c.name }))} />
    </div>
  );
}
