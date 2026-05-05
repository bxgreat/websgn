'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { BlogPostStatus } from '@/lib/db/schema';

interface PostItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  status: BlogPostStatus;
  publishedAt: string | null;
  updatedAt: string;
  coverImage: string | null;
  tags: string[];
}

interface BlogPostsTableProps {
  posts: PostItem[];
  categories: string[];
}

export default function BlogPostsTable({ posts, categories }: BlogPostsTableProps) {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | BlogPostStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      if (statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (
          !p.title.toLowerCase().includes(q) &&
          !p.author.toLowerCase().includes(q) &&
          !p.category.toLowerCase().includes(q) &&
          !p.tags.some((t) => t.toLowerCase().includes(q))
        ) {
          return false;
        }
      }
      return true;
    });
  }, [posts, search, statusFilter, categoryFilter]);

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Hapus artikel "${title}"? Tindakan ini tidak bisa dibatalkan.`)) return;
    setDeletingId(id);
    setError(null);
    try {
      const res = await fetch(`/api/admin/blog/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menghapus');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghapus');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      {error && (
        <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200">
          {error}
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy-100 md:flex-row md:items-center">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-navy-400">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </span>
          <input
            type="search"
            placeholder="Cari judul, penulis, kategori, tag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field !pl-9 !py-2.5 !text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
          className="input-field !py-2.5 !text-sm md:w-40"
        >
          <option value="all">Semua Status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="input-field !py-2.5 !text-sm md:w-48"
        >
          <option value="all">Semua Kategori</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <p className="mt-4 text-sm text-navy-500">
        Menampilkan <strong className="text-navy-900">{filtered.length}</strong> dari {posts.length} artikel
      </p>

      {filtered.length === 0 ? (
        <div className="mt-4 rounded-2xl bg-white p-12 text-center shadow-sm ring-1 ring-navy-100">
          <svg className="mx-auto text-navy-300" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <path d="M14 2v6h6"/>
          </svg>
          <p className="mt-3 font-serif text-lg font-bold text-navy-900">Belum ada artikel</p>
          <p className="mt-1 text-sm text-navy-500">
            {posts.length === 0
              ? 'Mulai dengan menulis artikel pertama Anda.'
              : 'Tidak ada artikel yang cocok dengan filter saat ini.'}
          </p>
          <Link href="/admin/blog/new" className="btn-gold mt-5 !text-xs">
            Tulis Artikel Baru
          </Link>
        </div>
      ) : (
        <div className="mt-4 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy-100">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-navy-50/60 text-left text-xs font-semibold uppercase tracking-wider text-navy-600">
                <tr>
                  <th className="px-4 py-3">Artikel</th>
                  <th className="hidden px-4 py-3 md:table-cell">Kategori</th>
                  <th className="hidden px-4 py-3 lg:table-cell">Penulis</th>
                  <th className="hidden px-4 py-3 sm:table-cell">Publikasi</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-navy-50/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-16 flex-shrink-0 overflow-hidden rounded bg-navy-100 ring-1 ring-navy-200">
                          {p.coverImage ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={p.coverImage} alt="" className="h-full w-full object-cover" />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-navy-300">
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg>
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <Link
                            href={`/admin/blog/${p.id}/edit`}
                            className="block truncate font-medium text-navy-900 hover:text-gold-600"
                          >
                            {p.title}
                          </Link>
                          <p className="truncate text-xs text-navy-500">{p.excerpt}</p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 text-navy-700 md:table-cell">
                      <span className="rounded-full bg-navy-100 px-2.5 py-0.5 text-xs font-semibold">
                        {p.category}
                      </span>
                    </td>
                    <td className="hidden px-4 py-3 text-navy-700 lg:table-cell">{p.author}</td>
                    <td className="hidden px-4 py-3 text-navy-700 sm:table-cell">
                      {p.publishedAt
                        ? new Date(p.publishedAt).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })
                        : <span className="text-navy-400">—</span>}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          p.status === 'published'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-navy-100 text-navy-600'
                        }`}
                      >
                        {p.status === 'published' ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        {p.status === 'published' && (
                          <Link
                            href={`/blog/${p.slug}`}
                            target="_blank"
                            className="rounded-lg p-2 text-navy-500 transition hover:bg-navy-100 hover:text-navy-900"
                            title="Lihat di website"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                          </Link>
                        )}
                        <Link
                          href={`/admin/blog/${p.id}/edit`}
                          className="rounded-lg p-2 text-gold-600 transition hover:bg-gold-50"
                          title="Edit"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(p.id, p.title)}
                          disabled={deletingId === p.id}
                          className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-40"
                          title="Hapus"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-2 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L5 6 M10 11v6 M14 11v6 M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
