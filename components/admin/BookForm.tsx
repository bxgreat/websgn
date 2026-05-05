'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { BookRow, CategoryRow } from '@/lib/db/schema';

type BookFormValues = {
  title: string;
  author: string;
  categoryId: string;
  isbn: string;
  publishedYear: string;
  synopsis: string;
  price: string;
  coverUrl: string;
  purchaseUrl: string;
  status: 'draft' | 'published';
};

const empty: BookFormValues = {
  title: '',
  author: '',
  categoryId: '',
  isbn: '',
  publishedYear: String(new Date().getFullYear()),
  synopsis: '',
  price: '0',
  coverUrl: '',
  purchaseUrl: '',
  status: 'draft',
};

interface BookFormProps {
  mode: 'create' | 'edit';
  book?: BookRow;
  categories: CategoryRow[];
}

export default function BookForm({ mode, book, categories }: BookFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<BookFormValues>(() =>
    book
      ? {
          title: book.title,
          author: book.author,
          categoryId: book.categoryId,
          isbn: book.isbn,
          publishedYear: String(book.publishedYear),
          synopsis: book.synopsis,
          price: String(book.price),
          coverUrl: book.coverUrl,
          purchaseUrl: book.purchaseUrl,
          status: book.status,
        }
      : { ...empty, categoryId: categories[0]?.id ?? '' },
  );
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  // For preview gradient on legacy seeded books
  const fallbackGradient = book?.coverGradient;
  const fallbackTextLight = book?.coverTextColor === 'light';

  const set = <K extends keyof BookFormValues>(k: K, v: BookFormValues[K]) =>
    setValues((s) => ({ ...s, [k]: v }));

  useEffect(() => {
    if (!values.categoryId && categories.length > 0) {
      set('categoryId', categories[0].id);
    }
  }, [categories, values.categoryId]);

  const handleUpload = async (file: File) => {
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload gagal');
      set('coverUrl', data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload gagal');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const payload = {
        title: values.title,
        author: values.author,
        categoryId: values.categoryId,
        isbn: values.isbn,
        publishedYear: Number(values.publishedYear),
        synopsis: values.synopsis,
        price: Number(values.price),
        coverUrl: values.coverUrl,
        purchaseUrl: values.purchaseUrl,
        status: values.status,
      };
      const url = mode === 'edit' && book ? `/api/admin/books/${book.id}` : '/api/admin/books';
      const method = mode === 'edit' ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan');
      router.push('/admin/books');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan');
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!book) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/books/${book.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menghapus');
      router.push('/admin/books');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghapus');
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        {error && (
          <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200">
            {error}
          </div>
        )}

        <Card title="Informasi Buku">
          <div className="space-y-4">
            <div>
              <label className="label" htmlFor="title">Judul Buku *</label>
              <input
                id="title" type="text" required maxLength={200}
                value={values.title}
                onChange={(e) => set('title', e.target.value)}
                className="input-field"
                placeholder="contoh: Jejak Kata Nusantara"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="label" htmlFor="author">Penulis *</label>
                <input
                  id="author" type="text" required maxLength={100}
                  value={values.author}
                  onChange={(e) => set('author', e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label className="label" htmlFor="category">Kategori *</label>
                <select
                  id="category" required
                  value={values.categoryId}
                  onChange={(e) => set('categoryId', e.target.value)}
                  className="input-field"
                >
                  <option value="" disabled>Pilih kategori</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label className="label" htmlFor="isbn">ISBN *</label>
                <input
                  id="isbn" type="text" required maxLength={32}
                  value={values.isbn}
                  onChange={(e) => set('isbn', e.target.value)}
                  className="input-field"
                  placeholder="978-xxx-xxxx-xx-x"
                />
              </div>
              <div>
                <label className="label" htmlFor="year">Tahun Terbit *</label>
                <input
                  id="year" type="number" required
                  min={1900} max={new Date().getFullYear() + 2}
                  value={values.publishedYear}
                  onChange={(e) => set('publishedYear', e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label className="label" htmlFor="price">Harga (Rp) *</label>
                <input
                  id="price" type="number" required min={0}
                  value={values.price}
                  onChange={(e) => set('price', e.target.value)}
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label className="label" htmlFor="synopsis">Sinopsis *</label>
              <textarea
                id="synopsis" required rows={6} maxLength={8000}
                value={values.synopsis}
                onChange={(e) => set('synopsis', e.target.value)}
                className="input-field resize-y"
                placeholder="Deskripsi isi buku, target pembaca, keunggulan..."
              />
              <p className="mt-1 text-xs text-navy-500">{values.synopsis.length} / 8000 karakter</p>
            </div>

            <div>
              <label className="label" htmlFor="purchaseUrl">Link Pembelian</label>
              <input
                id="purchaseUrl" type="url" maxLength={500}
                value={values.purchaseUrl}
                onChange={(e) => set('purchaseUrl', e.target.value)}
                className="input-field"
                placeholder="https://shopee.co.id/... atau https://tokopedia.com/..."
              />
              <p className="mt-1 text-xs text-navy-500">URL marketplace, Gramedia, dll.</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Sidebar */}
      <aside className="space-y-6">
        <Card title="Status Publikasi">
          <fieldset className="space-y-2">
            {[
              { v: 'draft', label: 'Draft', desc: 'Tersembunyi dari publik.' },
              { v: 'published', label: 'Terbit', desc: 'Tampil di katalog publik.' },
            ].map((opt) => (
              <label
                key={opt.v}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${
                  values.status === opt.v
                    ? 'border-gold-500 bg-gold-50'
                    : 'border-navy-100 hover:bg-navy-50'
                }`}
              >
                <input
                  type="radio"
                  name="status"
                  value={opt.v}
                  checked={values.status === opt.v}
                  onChange={() => set('status', opt.v as 'draft' | 'published')}
                  className="mt-1"
                />
                <div>
                  <p className="text-sm font-semibold text-navy-900">{opt.label}</p>
                  <p className="text-xs text-navy-500">{opt.desc}</p>
                </div>
              </label>
            ))}
          </fieldset>
        </Card>

        <Card title="Cover Buku">
          <div className="space-y-3">
            <div
              className="relative flex aspect-[3/4] flex-col items-center justify-center overflow-hidden rounded-xl bg-navy-100"
              style={
                values.coverUrl
                  ? undefined
                  : fallbackGradient
                  ? { background: fallbackGradient }
                  : undefined
              }
            >
              {values.coverUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={values.coverUrl}
                  alt="Preview cover"
                  className="h-full w-full object-cover"
                />
              ) : fallbackGradient ? (
                <div className={`p-4 text-center ${fallbackTextLight ? 'text-white' : 'text-navy-900'}`}>
                  <p className="font-serif text-lg font-bold">{values.title || 'Cover Default'}</p>
                  <p className="mt-1 text-xs">{values.author || 'Penulis'}</p>
                </div>
              ) : (
                <div className="text-center text-navy-400">
                  <svg className="mx-auto" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg>
                  <p className="mt-2 text-xs">Belum ada cover</p>
                </div>
              )}
              {uploading && (
                <div className="absolute inset-0 flex items-center justify-center bg-navy-900/60 text-sm font-semibold text-white">
                  Mengunggah...
                </div>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleUpload(f);
                e.target.value = '';
              }}
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="btn-outline w-full !py-2.5 !text-xs disabled:opacity-50"
              >
                {values.coverUrl ? 'Ganti Cover' : 'Upload Cover'}
              </button>
              {values.coverUrl && (
                <button
                  type="button"
                  onClick={() => set('coverUrl', '')}
                  className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 ring-1 ring-red-200 transition hover:bg-red-100"
                >
                  Hapus
                </button>
              )}
            </div>
            <p className="text-xs text-navy-500">
              JPG/PNG/WEBP/GIF, maksimum 4 MB. Rasio rekomendasi 3:4.
            </p>
          </div>
        </Card>

        <div className="space-y-2">
          <button
            type="submit"
            disabled={saving || uploading}
            className="btn-primary w-full disabled:opacity-50"
          >
            {saving ? 'Menyimpan...' : mode === 'edit' ? 'Simpan Perubahan' : 'Tambah Buku'}
          </button>
          <Link href="/admin/books" className="btn-outline w-full !py-2.5 !text-xs">
            Batal
          </Link>
          {mode === 'edit' && book && (
            <div className="mt-4 rounded-xl bg-red-50 p-4 ring-1 ring-red-200">
              <p className="text-xs font-bold uppercase tracking-wider text-red-700">
                Zona Berbahaya
              </p>
              <p className="mt-1 text-xs text-red-600">
                Menghapus buku akan menghilangkan datanya dari sistem secara permanen.
              </p>
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="mt-3 w-full rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
                >
                  Hapus Buku
                </button>
              ) : (
                <div className="mt-3 grid gap-2">
                  <p className="text-xs font-semibold text-red-700">
                    Yakin ingin menghapus &quot;{book.title}&quot;?
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleDelete}
                      disabled={saving}
                      className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white disabled:opacity-50"
                    >
                      {saving ? 'Menghapus...' : 'Ya, hapus'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      disabled={saving}
                      className="flex-1 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-navy-700 ring-1 ring-navy-200"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </aside>
    </form>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy-100 md:p-6">
      <h3 className="mb-4 font-serif text-base font-bold text-navy-900">{title}</h3>
      {children}
    </div>
  );
}
