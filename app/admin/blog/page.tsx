import Link from 'next/link';
import { db } from '@/lib/db';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import BlogPostsTable from '@/components/admin/BlogPostsTable';

export const dynamic = 'force-dynamic';

export default async function AdminBlogPage() {
  const { blogPosts } = db();
  const all = blogPosts.all();

  // Sort: published first by publishedAt desc, then drafts by updatedAt desc.
  all.sort((a, b) => {
    const aRef = a.publishedAt ?? a.updatedAt;
    const bRef = b.publishedAt ?? b.updatedAt;
    return bRef.localeCompare(aRef);
  });

  const items = all.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    author: p.author,
    status: p.status,
    publishedAt: p.publishedAt,
    updatedAt: p.updatedAt,
    coverImage: p.coverImage,
    tags: p.tags,
  }));

  const categories = Array.from(new Set(items.map((p) => p.category))).sort();

  return (
    <div>
      <AdminPageHeader
        title="Kelola Blog"
        description="Tulis, edit, atau publikasikan artikel blog. Hanya artikel berstatus published yang muncul di /blog publik."
        breadcrumbs={[{ href: '/admin', label: 'Admin' }, { label: 'Blog' }]}
        actions={
          <Link href="/admin/blog/new" className="btn-gold !py-2.5 !text-xs">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Tulis Artikel
          </Link>
        }
      />
      <BlogPostsTable posts={items} categories={categories} />
    </div>
  );
}
