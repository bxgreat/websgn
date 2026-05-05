import PageHero from '@/components/PageHero';
import CTASection from '@/components/CTASection';
import BlogClient from '@/components/BlogClient';
import { getPublishedPosts, getPublicBlogCategories } from '@/lib/public-blog';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Blog & Inspirasi',
  description:
    'Artikel, panduan, dan inspirasi seputar dunia penerbitan dari tim editorial Smart Global Nusantara.',
};

export default function BlogPage() {
  const posts = getPublishedPosts();
  const categories = getPublicBlogCategories();

  return (
    <>
      <PageHero
        eyebrow="Blog & Inspirasi"
        title="Bacaan untuk Penulis dan Pembaca Sejati"
        description="Artikel, panduan, dan inspirasi dari tim editorial Smart Global Nusantara — diperbarui setiap minggu."
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'Blog' }]}
      />

      <section className="section bg-white">
        <div className="container-custom">
          <BlogClient posts={posts} categories={categories} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
