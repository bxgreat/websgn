import PageHero from '@/components/PageHero';
import CTASection from '@/components/CTASection';
import KatalogClient from '@/components/KatalogClient';
import { getPublicBooks, getPublicCategories } from '@/lib/public-books';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Katalog Buku',
  description:
    'Jelajahi katalog buku Smart Global Nusantara — sastra, akademik, anak, religi, bisnis, dan lainnya.',
};

export default function KatalogPage() {
  const books = getPublicBooks();
  const categories = getPublicCategories();

  return (
    <>
      <PageHero
        eyebrow="Katalog Buku"
        title="Jelajahi Karya Pilihan dari Penulis Indonesia"
        description="Lebih dari 500 judul dari berbagai genre — sastra, akademik, anak, bisnis, hingga buku religi. Temukan bacaan berikutnya di sini."
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'Katalog' }]}
      />
      <section className="section bg-white">
        <div className="container-custom">
          <KatalogClient books={books} categories={categories} />
        </div>
      </section>
      <CTASection />
    </>
  );
}
