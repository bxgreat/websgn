import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import BookForm from '@/components/admin/BookForm';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: { id: string };
}

export default async function EditBookPage({ params }: PageProps) {
  const { books, categories } = db();
  const book = books.findById(params.id);
  if (!book) notFound();

  const cats = categories.all();
  cats.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div>
      <AdminPageHeader
        title="Edit Buku"
        description={`Mengubah data buku: ${book.title}`}
        breadcrumbs={[
          { href: '/admin', label: 'Admin' },
          { href: '/admin/books', label: 'Buku' },
          { label: 'Edit' },
        ]}
      />
      <BookForm mode="edit" book={book} categories={cats} />
    </div>
  );
}
