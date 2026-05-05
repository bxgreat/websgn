'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  bookCount: number;
}

interface CategoriesManagerProps {
  initial: Category[];
}

interface FormState {
  name: string;
  slug: string;
  description: string;
}

const empty: FormState = { name: '', slug: '', description: '' };

export default function CategoriesManager({ initial }: CategoriesManagerProps) {
  const router = useRouter();
  const [categories, setCategories] = useState(initial);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(empty);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const startCreate = () => {
    setEditingId('new');
    setForm(empty);
    setError(null);
  };

  const startEdit = (c: Category) => {
    setEditingId(c.id);
    setForm({ name: c.name, slug: c.slug, description: c.description ?? '' });
    setError(null);
  };

  const cancel = () => {
    setEditingId(null);
    setForm(empty);
    setError(null);
  };

  const refresh = async () => {
    const res = await fetch('/api/admin/categories', { cache: 'no-store' });
    const data = await res.json();
    if (res.ok) setCategories(data.categories);
    router.refresh();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingId) return;
    setBusy(true);
    setError(null);
    try {
      const url = editingId === 'new'
        ? '/api/admin/categories'
        : `/api/admin/categories/${editingId}`;
      const method = editingId === 'new' ? 'POST' : 'PUT';
      const res = await fetch(url, {
        method,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan');
      await refresh();
      cancel();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan');
    } finally {
      setBusy(false);
    }
  };

  const remove = async (c: Category) => {
    if (c.bookCount > 0) {
      window.alert(`Kategori "${c.name}" masih digunakan ${c.bookCount} buku. Pindahkan buku terlebih dahulu.`);
      return;
    }
    if (!window.confirm(`Hapus kategori "${c.name}"?`)) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/categories/${c.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menghapus');
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghapus');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200">
            {error}
          </div>
        )}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy-100">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-navy-50/60 text-left text-xs font-semibold uppercase tracking-wider text-navy-600">
                <tr>
                  <th className="px-4 py-3">Nama</th>
                  <th className="hidden px-4 py-3 sm:table-cell">Slug</th>
                  <th className="px-4 py-3">Buku</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100">
                {categories.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-12 text-center text-navy-500">
                      Belum ada kategori. Tambah kategori pertama Anda.
                    </td>
                  </tr>
                ) : (
                  categories.map((c) => (
                    <tr key={c.id} className="hover:bg-navy-50/30">
                      <td className="px-4 py-3">
                        <p className="font-medium text-navy-900">{c.name}</p>
                        {c.description && (
                          <p className="mt-0.5 text-xs text-navy-500 line-clamp-1">{c.description}</p>
                        )}
                      </td>
                      <td className="hidden px-4 py-3 font-mono text-xs text-navy-600 sm:table-cell">{c.slug}</td>
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-navy-100 px-2.5 py-0.5 text-xs font-semibold text-navy-700">
                          {c.bookCount}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => startEdit(c)}
                            disabled={busy}
                            className="rounded-lg p-2 text-gold-600 transition hover:bg-gold-50 disabled:opacity-40"
                            title="Edit"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                          </button>
                          <button
                            type="button"
                            onClick={() => remove(c)}
                            disabled={busy || c.bookCount > 0}
                            className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-40"
                            title={c.bookCount > 0 ? 'Tidak bisa dihapus: masih dipakai buku' : 'Hapus'}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-2 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L5 6"/></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <aside className="lg:col-span-1">
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy-100 md:p-6 lg:sticky lg:top-6">
          {editingId ? (
            <form onSubmit={submit} className="space-y-4">
              <h3 className="font-serif text-base font-bold text-navy-900">
                {editingId === 'new' ? 'Tambah Kategori' : 'Edit Kategori'}
              </h3>
              <div>
                <label className="label" htmlFor="cat-name">Nama Kategori *</label>
                <input
                  id="cat-name" type="text" required maxLength={60}
                  value={form.name}
                  onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                  className="input-field"
                  placeholder="contoh: Sastra"
                />
              </div>
              <div>
                <label className="label" htmlFor="cat-slug">Slug</label>
                <input
                  id="cat-slug" type="text" maxLength={80}
                  value={form.slug}
                  onChange={(e) => setForm((s) => ({ ...s, slug: e.target.value }))}
                  className="input-field font-mono text-sm"
                  placeholder="otomatis dari nama"
                />
              </div>
              <div>
                <label className="label" htmlFor="cat-desc">Deskripsi</label>
                <textarea
                  id="cat-desc" rows={3} maxLength={500}
                  value={form.description}
                  onChange={(e) => setForm((s) => ({ ...s, description: e.target.value }))}
                  className="input-field resize-none"
                  placeholder="Deskripsi singkat (opsional)"
                />
              </div>
              <div className="flex gap-2">
                <button type="submit" disabled={busy} className="btn-primary flex-1 !py-2.5 !text-xs disabled:opacity-50">
                  {busy ? 'Menyimpan...' : 'Simpan'}
                </button>
                <button
                  type="button"
                  onClick={cancel}
                  disabled={busy}
                  className="btn-outline flex-1 !py-2.5 !text-xs"
                >
                  Batal
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              </div>
              <h3 className="mt-3 font-serif text-base font-bold text-navy-900">
                Tambah Kategori
              </h3>
              <p className="mt-1 text-sm text-navy-500">
                Buat kategori baru untuk mengelompokkan buku.
              </p>
              <button type="button" onClick={startCreate} className="btn-gold mt-4 w-full !py-2.5 !text-xs">
                Tambah Kategori Baru
              </button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
