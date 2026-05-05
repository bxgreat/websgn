import Link from 'next/link';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth-server';
import AdminPageHeader from '@/components/admin/AdminPageHeader';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const session = await getSession();
  const { books, categories, consultations, blogPosts } = db();
  const allBooks = books.all();
  const allMessages = consultations.all();
  const allPosts = blogPosts.all();
  const newMessages = allMessages.filter((m) => m.status === 'new');
  const publishedBooks = allBooks.filter((b) => b.status === 'published');
  const draftBooks = allBooks.filter((b) => b.status === 'draft');
  const publishedPosts = allPosts.filter((p) => p.status === 'published');
  const draftPosts = allPosts.filter((p) => p.status === 'draft');

  const recentBooks = [...allBooks]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5);
  const recentMessages = [...allMessages]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);
  const recentPosts = [...allPosts]
    .sort((a, b) => {
      const aRef = a.publishedAt ?? a.updatedAt;
      const bRef = b.publishedAt ?? b.updatedAt;
      return bRef.localeCompare(aRef);
    })
    .slice(0, 5);

  const stats = [
    {
      label: 'Total Buku',
      value: allBooks.length,
      sub: `${publishedBooks.length} terbit · ${draftBooks.length} draft`,
      href: '/admin/books',
      iconPath: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z',
      tone: 'gold',
    },
    {
      label: 'Kategori',
      value: categories.count(),
      sub: 'Klasifikasi buku',
      href: '/admin/categories',
      iconPath: 'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z',
      tone: 'navy',
    },
    {
      label: 'Total Pesan',
      value: allMessages.length,
      sub: `${newMessages.length} baru belum dibaca`,
      href: '/admin/messages',
      iconPath: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
      tone: 'gold',
    },
    {
      label: 'Artikel Blog',
      value: allPosts.length,
      sub: `${publishedPosts.length} terbit · ${draftPosts.length} draft`,
      href: '/admin/blog',
      iconPath: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8',
      tone: 'navy',
    },
  ];

  return (
    <div>
      <AdminPageHeader
        title={`Selamat datang, ${session?.name ?? 'Admin'} 👋`}
        description="Ringkasan aktivitas admin panel Smart Global Nusantara."
        actions={
          <Link href="/admin/books/new" className="btn-gold !py-2.5 !text-xs">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Tambah Buku
          </Link>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy-100 transition hover:shadow-md hover:ring-navy-200"
          >
            <div className="flex items-start justify-between">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                  s.tone === 'gold'
                    ? 'bg-gold-50 text-gold-600'
                    : 'gradient-navy text-gold-400'
                }`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={s.iconPath} />
                </svg>
              </div>
              <span className="text-navy-300 transition group-hover:text-gold-500">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </span>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-navy-500">
              {s.label}
            </p>
            <p className="mt-1 font-serif text-3xl font-bold text-navy-900">
              {s.value}
            </p>
            <p className="mt-0.5 text-xs text-navy-500">{s.sub}</p>
          </Link>
        ))}
      </div>

      {/* Recent activity */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-100">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-navy-900">
              Buku Terbaru
            </h2>
            <Link href="/admin/books" className="text-xs font-semibold text-gold-600 hover:underline">
              Lihat semua
            </Link>
          </div>
          {recentBooks.length === 0 ? (
            <p className="mt-4 text-sm text-navy-500">Belum ada buku.</p>
          ) : (
            <ul className="mt-4 divide-y divide-navy-100">
              {recentBooks.map((b) => (
                <li key={b.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <Link
                      href={`/admin/books/${b.id}/edit`}
                      className="block truncate font-medium text-navy-900 hover:text-gold-600"
                    >
                      {b.title}
                    </Link>
                    <p className="truncate text-xs text-navy-500">oleh {b.author}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      b.status === 'published'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-navy-100 text-navy-600'
                    }`}
                  >
                    {b.status === 'published' ? 'Terbit' : 'Draft'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-100">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-navy-900">
              Artikel Terbaru
            </h2>
            <Link href="/admin/blog" className="text-xs font-semibold text-gold-600 hover:underline">
              Lihat semua
            </Link>
          </div>
          {recentPosts.length === 0 ? (
            <p className="mt-4 text-sm text-navy-500">Belum ada artikel.</p>
          ) : (
            <ul className="mt-4 divide-y divide-navy-100">
              {recentPosts.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <Link
                      href={`/admin/blog/${p.id}/edit`}
                      className="block truncate font-medium text-navy-900 hover:text-gold-600"
                    >
                      {p.title}
                    </Link>
                    <p className="truncate text-xs text-navy-500">{p.category}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      p.status === 'published'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-navy-100 text-navy-600'
                    }`}
                  >
                    {p.status === 'published' ? 'Terbit' : 'Draft'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-100">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-navy-900">
              Pesan Terbaru
            </h2>
            <Link href="/admin/messages" className="text-xs font-semibold text-gold-600 hover:underline">
              Lihat semua
            </Link>
          </div>
          {recentMessages.length === 0 ? (
            <p className="mt-4 text-sm text-navy-500">Belum ada pesan masuk.</p>
          ) : (
            <ul className="mt-4 divide-y divide-navy-100">
              {recentMessages.map((m) => (
                <li key={m.id} className="py-3">
                  <div className="flex items-center justify-between gap-3">
                    <Link href="/admin/messages" className="truncate font-medium text-navy-900 hover:text-gold-600">
                      {m.name}
                    </Link>
                    {m.status === 'new' && (
                      <span className="shrink-0 rounded-full bg-gold-500 px-2 py-0.5 text-[10px] font-bold uppercase text-navy-900">
                        Baru
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 truncate text-xs text-navy-500">{m.topic || m.email}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
