import { db } from '@/lib/db';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import BlogPostForm from '@/components/admin/BlogPostForm';

export const dynamic = 'force-dynamic';

export default async function NewBlogPostPage() {
  const all = db().blogPosts.all();
  const categories = Array.from(new Set(all.map((p) => p.category))).sort();
  const authors = Array.from(new Set(all.map((p) => p.author))).sort();

  return (
    <div>
      <AdminPageHeader
        title="Tulis Artikel Baru"
        description="Lengkapi konten artikel. Anda bisa simpan sebagai draft dulu, atau langsung publish."
        breadcrumbs={[
          { href: '/admin', label: 'Admin' },
          { href: '/admin/blog', label: 'Blog' },
          { label: 'Tulis' },
        ]}
      />
      <BlogPostForm
        mode="create"
        knownCategories={categories}
        knownAuthors={authors}
      />
    </div>
  );
}
