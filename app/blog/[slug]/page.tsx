import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import CTASection from '@/components/CTASection';
import {
  getPublishedPostBySlug,
  getRelatedPublishedPosts,
} from '@/lib/public-blog';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: { slug: string };
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = getPublishedPostBySlug(params.slug);
  if (!post) return { title: 'Artikel Tidak Ditemukan' };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function DetailBlogPage({ params }: PageProps) {
  const post = getPublishedPostBySlug(params.slug);
  if (!post) notFound();

  const related = getRelatedPublishedPosts(params.slug);

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { href: '/', label: 'Home' },
          { href: '/blog', label: 'Blog' },
          { label: post.title },
        ]}
      />

      <article className="bg-white py-12 md:py-20">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 text-sm text-navy-500 border-b border-navy-100 pb-6">
              <span className="font-semibold text-navy-900">{post.author}</span>
              <span>·</span>
              <span>
                {new Date(post.publishedAt).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
              <span>·</span>
              <span>{post.readMinutes} menit baca</span>
            </div>

            {/* Cover */}
            <div
              className="mt-8 relative flex aspect-[16/9] items-end overflow-hidden rounded-2xl p-8 shadow-lg"
              style={post.coverImage ? undefined : { background: post.coverGradient }}
            >
              {post.coverImage && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              <span
                className={`relative text-xs font-bold uppercase tracking-wider ${
                  post.coverImage
                    ? 'text-white drop-shadow'
                    : post.coverTextColor === 'light'
                    ? 'text-white'
                    : 'text-navy-900'
                }`}
              >
                {post.category}
              </span>
            </div>

            {/* Content */}
            <div className="mt-10 space-y-5 text-base leading-relaxed text-navy-700 md:text-lg">
              {post.content.length > 0 ? (
                post.content.map((para, i) => <p key={i}>{para}</p>)
              ) : (
                <p className="italic text-navy-400">Konten belum tersedia.</p>
              )}
            </div>

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="mt-10 flex flex-wrap gap-2 border-t border-navy-100 pt-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-navy-500">
                  Tag:
                </span>
                {post.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-navy-100 px-3 py-1 text-xs font-medium text-navy-700"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            )}

            {/* Share */}
            <div className="mt-12 flex items-center justify-between gap-4 rounded-2xl bg-navy-50 p-6">
              <div>
                <p className="text-sm font-semibold text-navy-900">
                  Bagikan artikel ini
                </p>
                <p className="text-xs text-navy-500 mt-1">
                  Bantu sebarkan inspirasi ke sesama penulis.
                </p>
              </div>
              <div className="flex gap-2">
                {[
                  { label: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${post.title} - ${post.excerpt}`)}` },
                  { label: 'Twitter', href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}` },
                  { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=` },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-navy-700 ring-1 ring-navy-200 transition hover:bg-gold-500 hover:text-navy-900 hover:ring-gold-500"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section bg-navy-50/50">
          <div className="container-custom">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="badge">Bacaan Lainnya</span>
                <h2 className="mt-3 section-title !text-3xl md:!text-4xl">
                  Artikel Terkait
                </h2>
              </div>
              <Link href="/blog" className="hidden sm:inline-flex btn-outline">
                Semua Artikel
              </Link>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group card flex flex-col overflow-hidden"
                >
                  <div
                    className="relative aspect-[16/10] flex items-end p-6 transition-transform duration-500 group-hover:scale-105"
                    style={p.coverImage ? undefined : { background: p.coverGradient }}
                  >
                    {p.coverImage && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.coverImage}
                        alt={p.title}
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                      />
                    )}
                    <span
                      className={`relative text-xs font-bold uppercase tracking-wider ${
                        p.coverImage
                          ? 'text-white drop-shadow'
                          : p.coverTextColor === 'light'
                          ? 'text-white'
                          : 'text-navy-900'
                      }`}
                    >
                      {p.category}
                    </span>
                  </div>
                  <div className="flex-1 p-6">
                    <h3 className="font-serif text-lg font-bold text-navy-900 line-clamp-2 group-hover:text-gold-600 transition">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-sm text-navy-600 line-clamp-2">
                      {p.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
