'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import CategoryFilter from '@/components/CategoryFilter';
import type { PublicBlogPost } from '@/lib/public-blog';

interface BlogClientProps {
  posts: PublicBlogPost[];
  categories: string[];
}

export default function BlogClient({ posts, categories }: BlogClientProps) {
  const [activeCat, setActiveCat] = useState<string>('Semua');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let list = [...posts];
    if (activeCat !== 'Semua') {
      list = list.filter((p) => p.category === activeCat);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    list.sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
    return list;
  }, [posts, activeCat, search]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  // Empty state — no posts at all (e.g. all drafts).
  if (posts.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl bg-navy-50 p-12 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-navy-400 shadow-sm">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <path d="M14 2v6h6"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
        </div>
        <h2 className="mt-4 font-serif text-xl font-bold text-navy-900">
          Belum Ada Artikel
        </h2>
        <p className="mt-2 text-sm text-navy-600">
          Tim editorial sedang menyiapkan artikel-artikel inspiratif. Silakan kembali lagi nanti — atau ikuti kami di media sosial untuk update terbaru.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative max-w-md flex-1">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-400">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </span>
            <input
              type="search"
              placeholder="Cari artikel atau tag..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field !pl-11"
            />
          </div>
        </div>
        <CategoryFilter
          categories={categories}
          active={activeCat}
          onChange={setActiveCat}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 rounded-2xl bg-navy-50 p-12 text-center">
          <h3 className="font-serif text-xl font-bold text-navy-900">
            Tidak Ada Artikel
          </h3>
          <p className="mt-2 text-sm text-navy-600">
            Coba kata kunci lain atau ubah filter kategori.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setActiveCat('Semua');
            }}
            className="btn-outline mt-5"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <>
          {/* Featured */}
          {featured && (
            <Link
              href={`/blog/${featured.slug}`}
              className="group mt-10 grid overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-navy-100 transition hover:shadow-xl lg:grid-cols-2"
            >
              <div
                className="relative flex aspect-[16/10] items-end p-8 transition-transform duration-500 group-hover:scale-105 lg:aspect-auto"
                style={
                  featured.coverImage
                    ? undefined
                    : { background: featured.coverGradient }
                }
              >
                {featured.coverImage && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={featured.coverImage}
                    alt={featured.title}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                )}
                <span
                  className={`relative text-xs font-bold uppercase tracking-wider ${
                    featured.coverImage
                      ? 'text-white drop-shadow'
                      : featured.coverTextColor === 'light'
                      ? 'text-white'
                      : 'text-navy-900'
                  }`}
                >
                  Featured · {featured.category}
                </span>
              </div>
              <div className="flex flex-col justify-center p-8 md:p-10">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                  {featured.category}
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-navy-900 md:text-3xl group-hover:text-gold-600 transition">
                  {featured.title}
                </h2>
                <p className="mt-4 text-navy-600">{featured.excerpt}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-navy-500">
                  <span>{featured.author}</span>
                  <span>·</span>
                  <span>{new Date(featured.publishedAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  <span>·</span>
                  <span>{featured.readMinutes} menit baca</span>
                </div>
                {featured.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {featured.tags.slice(0, 5).map((t) => (
                      <span key={t} className="rounded-full bg-navy-100 px-2.5 py-0.5 text-xs text-navy-700">
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          )}

          {/* Rest */}
          {rest.length > 0 && (
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group card flex flex-col overflow-hidden"
                >
                  <div
                    className="relative aspect-[16/10] flex items-end p-6 transition-transform duration-500 group-hover:scale-105"
                    style={
                      post.coverImage
                        ? undefined
                        : { background: post.coverGradient }
                    }
                  >
                    {post.coverImage && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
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
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-lg font-bold text-navy-900 line-clamp-2 group-hover:text-gold-600 transition">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm text-navy-600 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="mt-5 flex items-center gap-3 border-t border-navy-100 pt-4 text-xs text-navy-500">
                      <span>{new Date(post.publishedAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      <span>·</span>
                      <span>{post.readMinutes} mnt</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}
