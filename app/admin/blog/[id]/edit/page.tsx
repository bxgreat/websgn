import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import BlogPostForm from '@/components/admin/BlogPostForm';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: { id: string };
}

export default async function EditBlogPostPage({ params }: PageProps) {
  const { blogPosts } = db();
  const post = blogPosts.findById(params.id);
  if (!post) notFound();

  const all = blogPosts.all();
  const categories = Array.from(new Set(all.map((p) => p.category))).sort();
  const authors = Array.from(new Set(all.map((p) => p.author))).sort();

  return (
    <div>
      <AdminPageHeader
        title="Edit Artikel"
        description={post.title}
        breadcrumbs={[
          { href: '/admin', label: 'Admin' },
          { href: '/admin/blog', label: 'Blog' },
          { label: 'Edit' },
        ]}
      />
      <BlogPostForm
        mode="edit"
        post={post}
        knownCategories={categories}
        knownAuthors={authors}
      />
    </div>
  );
}
