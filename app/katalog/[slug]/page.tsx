import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import BookCard from '@/components/BookCard';
import CTASection from '@/components/CTASection';
import {
  getPublicBookBySlug,
  getRelatedPublicBooks,
} from '@/lib/public-books';
import { whatsappLink } from '@/lib/site';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: { slug: string };
}

export function generateMetadata({ params }: PageProps): Metadata {
  const book = getPublicBookBySlug(params.slug);
  if (!book) return { title: 'Buku Tidak Ditemukan' };
  return {
    title: book.title,
    description: book.description,
  };
}

export default function DetailBukuPage({ params }: PageProps) {
  const book = getPublicBookBySlug(params.slug);
  if (!book) notFound();

  const related = getRelatedPublicBooks(params.slug);
  const orderMessage = `Halo Smart Global Nusantara, saya tertarik untuk memesan buku:\n\n*${book.title}*\nPenulis: ${book.author}\nHarga: Rp ${book.price.toLocaleString('id-ID')}\n\nMohon info ketersediaan stok dan ongkos kirim.`;

  return (
    <>
      <PageHero
        title={book.title}
        eyebrow={book.category}
        description={`oleh ${book.author} · ${book.publishedYear}`}
        breadcrumbs={[
          { href: '/', label: 'Home' },
          { href: '/katalog', label: 'Katalog' },
          { label: book.title },
        ]}
      />

      <section className="bg-white py-12 md:py-20">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            {/* Cover */}
            <div className="lg:col-span-2">
              <div className="sticky top-28">
                <div
                  className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-navy-100"
                  style={book.coverUrl ? undefined : { background: book.coverGradient }}
                >
                  {book.coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={book.coverUrl}
                      alt={book.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                      <div className={`mb-4 h-1 w-16 ${book.coverTextColor === 'light' ? 'bg-white/70' : 'bg-navy-900/70'}`} />
                      <span className={`font-serif text-3xl font-bold leading-tight ${book.coverTextColor === 'light' ? 'text-white' : 'text-navy-900'}`}>
                        {book.title}
                      </span>
                      <span className={`mt-3 text-sm uppercase tracking-wider ${book.coverTextColor === 'light' ? 'text-white/80' : 'text-navy-700'}`}>
                        {book.author}
                      </span>
                      <div className={`mt-auto h-1 w-20 ${book.coverTextColor === 'light' ? 'bg-white/70' : 'bg-navy-900/70'}`} />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="lg:col-span-3">
              <span className="badge">{book.category}</span>
              <h1 className="mt-4 font-serif text-3xl font-bold text-navy-900 md:text-4xl">
                {book.title}
              </h1>
              <p className="mt-2 text-lg text-navy-600">oleh <span className="font-semibold text-navy-900">{book.author}</span></p>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-serif text-4xl font-bold text-navy-900">
                  Rp {book.price.toLocaleString('id-ID')}
                </span>
                <span className="text-sm text-navy-500">harga retail</span>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {(book as any).coverUrl || true ? (
                  <a
                    href={whatsappLink(orderMessage)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gold"
                  >
                    Pesan via WhatsApp
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.889-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.992c-.003 5.45-4.437 9.886-9.886 9.886zm8.413-18.299A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  </a>
                ) : null}
                {(book as any).purchaseUrl ? (
                  <a
                    href={(book as any).purchaseUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    Beli di Marketplace
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  </a>
                ) : null}
                <Link href="/kontak" className="btn-outline">
                  Tanya Stok
                </Link>
              </div>

              <div className="mt-10 grid gap-3 rounded-2xl bg-navy-50 p-6 sm:grid-cols-2">
                <DetailItem label="ISBN" value={book.isbn} />
                <DetailItem label="Tahun Terbit" value={String(book.publishedYear)} />
                <DetailItem label="Kategori" value={book.category} />
                <DetailItem label="Penulis" value={book.author} />
              </div>

              <div className="mt-10">
                <h2 className="font-serif text-2xl font-bold text-navy-900">Sinopsis</h2>
                <p className="mt-4 text-navy-700 leading-relaxed">{book.synopsis}</p>
              </div>

              {book.reviews && book.reviews.length > 0 && (
                <div className="mt-12">
                  <h2 className="font-serif text-2xl font-bold text-navy-900">
                    Ulasan Pembaca
                  </h2>
                  <div className="mt-5 space-y-4">
                    {book.reviews.map((r, i) => (
                      <div key={i} className="card p-6">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-navy-900">{r.name}</span>
                          <div className="flex">
                            {Array.from({ length: 5 }).map((_, idx) => (
                              <svg
                                key={idx}
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill={idx < r.rating ? '#d4a017' : 'none'}
                                stroke={idx < r.rating ? '#d4a017' : '#cbd5e1'}
                                strokeWidth="2"
                              >
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                              </svg>
                            ))}
                          </div>
                        </div>
                        <p className="mt-3 text-sm text-navy-600">{r.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-navy-50/50">
          <div className="container-custom">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="badge">Buku Lainnya</span>
                <h2 className="mt-3 section-title !text-3xl md:!text-4xl">
                  Dari Kategori {book.category}
                </h2>
              </div>
              <Link href="/katalog" className="hidden sm:inline-flex btn-outline">
                Lihat Semua
              </Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((b) => (
                <BookCard key={b.slug} book={b} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-xs font-semibold uppercase tracking-wider text-navy-500">
        {label}
      </span>
      <span className="mt-1 font-medium text-navy-900">{value}</span>
    </div>
  );
}
