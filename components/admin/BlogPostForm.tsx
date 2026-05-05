'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { BlogPostRow, BlogPostStatus } from '@/lib/db/schema';

interface BlogFormValues {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tagsInput: string; // comma-separated, derived to array on submit
  author: string;
  status: BlogPostStatus;
  publishedAt: string; // YYYY-MM-DD or empty
}

const empty: BlogFormValues = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  coverImage: '',
  category: '',
  tagsInput: '',
  author: '',
  status: 'draft',
  publishedAt: '',
};

interface BlogPostFormProps {
  mode: 'create' | 'edit';
  post?: BlogPostRow;
  knownCategories: string[];
  knownAuthors: string[];
}

function isoToDateInput(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  // YYYY-MM-DD in local time
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export default function BlogPostForm({
  mode,
  post,
  knownCategories,
  knownAuthors,
}: BlogPostFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<BlogFormValues>(() =>
    post
      ? {
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          coverImage: post.coverImage ?? '',
          category: post.category,
          tagsInput: post.tags.join(', '),
          author: post.author,
          status: post.status,
          publishedAt: isoToDateInput(post.publishedAt),
        }
      : empty,
  );
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const set = <K extends keyof BlogFormValues>(k: K, v: BlogFormValues[K]) =>
    setValues((s) => ({ ...s, [k]: v }));

  // Auto-derive slug from title for new posts only, until the user edits it manually.
  const [slugTouched, setSlugTouched] = useState(mode === 'edit');
  useEffect(() => {
    if (mode === 'create' && !slugTouched) {
      const next = values.title
        .toLowerCase()
        .normalize('NFKD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 80);
      setValues((s) => (s.slug === next ? s : { ...s, slug: next }));
    }
  }, [values.title, slugTouched, mode]);

  const handleUpload = async (file: File) => {
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('kind', 'blog');
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload gagal');
      set('coverImage', data.url);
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
        slug: values.slug || undefined,
        excerpt: values.excerpt,
        content: values.content,
        coverImage: values.coverImage || null,
        category: values.category,
        tags: values.tagsInput,
        author: values.author,
        status: values.status,
        publishedAt: values.publishedAt || null,
      };
      const url = mode === 'edit' && post ? `/api/admin/blog/${post.id}` : '/api/admin/blog';
      const method = mode === 'edit' ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan');
      router.push('/admin/blog');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan');
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!post) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/blog/${post.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menghapus');
      router.push('/admin/blog');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghapus');
      setSaving(false);
    }
  };

  const tagPreview = values.tagsInput
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        {error && (
          <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200">
            {error}
          </div>
        )}

        <Card title="Konten Artikel">
          <div className="space-y-4">
            <div>
              <label className="label" htmlFor="bp-title">Judul *</label>
              <input
                id="bp-title" type="text" required maxLength={200}
                value={values.title}
                onChange={(e) => set('title', e.target.value)}
                className="input-field"
                placeholder="contoh: 7 Langkah Memulai Menulis Buku"
              />
            </div>

            <div>
              <label className="label" htmlFor="bp-slug">Slug *</label>
              <div className="flex items-center gap-2">
                <span className="rounded-l-lg border border-navy-200 bg-navy-50 px-3 py-3 text-xs text-navy-500">/blog/</span>
                <input
                  id="bp-slug" type="text" required maxLength={120}
                  value={values.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    set('slug', e.target.value);
                  }}
                  className="input-field !rounded-l-none font-mono text-sm"
                  placeholder="auto-dari-judul"
                />
              </div>
              <p className="mt-1 text-xs text-navy-500">
                Harus unik. Akan di-normalisasi otomatis (huruf kecil, tanda hubung).
              </p>
            </div>

            <div>
              <label className="label" htmlFor="bp-excerpt">Ringkasan (Excerpt) *</label>
              <textarea
                id="bp-excerpt" required rows={2} maxLength={500}
                value={values.excerpt}
                onChange={(e) => set('excerpt', e.target.value)}
                className="input-field resize-y"
                placeholder="1–2 kalimat yang merangkum isi artikel."
              />
              <p className="mt-1 text-xs text-navy-500">{values.excerpt.length} / 500 karakter</p>
            </div>

            <div>
              <label className="label" htmlFor="bp-content">Konten *</label>
              <textarea
                id="bp-content" required rows={16} maxLength={60000}
                value={values.content}
                onChange={(e) => set('content', e.target.value)}
                className="input-field resize-y font-sans leading-relaxed"
                placeholder="Tulis isi artikel. Pisahkan paragraf dengan baris kosong (Enter dua kali)."
              />
              <p className="mt-1 text-xs text-navy-500">
                {values.content.length} / 60000 karakter · Pisahkan paragraf dengan baris kosong.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Sidebar */}
      <aside className="space-y-6">
        <Card title="Status & Publikasi">
          <fieldset className="space-y-2">
            {[
              { v: 'draft', label: 'Draft', desc: 'Belum tampil di publik.' },
              { v: 'published', label: 'Published', desc: 'Tayang di /blog publik.' },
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
                  onChange={() => set('status', opt.v as BlogPostStatus)}
                  className="mt-1"
                />
                <div>
                  <p className="text-sm font-semibold text-navy-900">{opt.label}</p>
                  <p className="text-xs text-navy-500">{opt.desc}</p>
                </div>
              </label>
            ))}
          </fieldset>

          <div className="mt-4">
            <label className="label" htmlFor="bp-published">Tanggal Publikasi</label>
            <input
              id="bp-published" type="date"
              value={values.publishedAt}
              onChange={(e) => set('publishedAt', e.target.value)}
              disabled={values.status === 'draft'}
              className="input-field !py-2.5 !text-sm disabled:bg-navy-50 disabled:text-navy-400"
            />
            <p className="mt-1 text-xs text-navy-500">
              {values.status === 'draft'
                ? 'Otomatis kosong saat draft.'
                : values.publishedAt
                ? 'Tanggal publikasi yang dipilih.'
                : 'Akan otomatis diisi tanggal hari ini saat disimpan.'}
            </p>
          </div>
        </Card>

        <Card title="Cover Image">
          <div className="space-y-3">
            <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-xl bg-navy-100">
              {values.coverImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={values.coverImage}
                  alt="Preview cover"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="text-center text-navy-400">
                  <svg className="mx-auto" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg>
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
                {values.coverImage ? 'Ganti Cover' : 'Upload Cover'}
              </button>
              {values.coverImage && (
                <button
                  type="button"
                  onClick={() => set('coverImage', '')}
                  className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 ring-1 ring-red-200 transition hover:bg-red-100"
                >
                  Hapus
                </button>
              )}
            </div>
            <p className="text-xs text-navy-500">JPG/PNG/WEBP/GIF, maks 4 MB. Rasio rekomendasi 16:9.</p>
          </div>
        </Card>

        <Card title="Meta">
          <div className="space-y-4">
            <div>
              <label className="label" htmlFor="bp-category">Kategori *</label>
              <input
                id="bp-category" type="text" required maxLength={60}
                value={values.category}
                onChange={(e) => set('category', e.target.value)}
                className="input-field"
                list="bp-category-list"
                placeholder="contoh: Tips Menulis"
              />
              <datalist id="bp-category-list">
                {knownCategories.map((c) => <option key={c} value={c} />)}
              </datalist>
            </div>
            <div>
              <label className="label" htmlFor="bp-author">Penulis *</label>
              <input
                id="bp-author" type="text" required maxLength={80}
                value={values.author}
                onChange={(e) => set('author', e.target.value)}
                className="input-field"
                list="bp-author-list"
                placeholder="contoh: Tim Redaksi SGN"
              />
              <datalist id="bp-author-list">
                {knownAuthors.map((a) => <option key={a} value={a} />)}
              </datalist>
            </div>
            <div>
              <label className="label" htmlFor="bp-tags">Tags</label>
              <input
                id="bp-tags" type="text" maxLength={300}
                value={values.tagsInput}
                onChange={(e) => set('tagsInput', e.target.value)}
                className="input-field"
                placeholder="pisahkan dengan koma, contoh: menulis, motivasi, draft"
              />
              {tagPreview.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {tagPreview.map((t) => (
                    <span key={t} className="rounded-full bg-navy-100 px-2.5 py-0.5 text-xs text-navy-700">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Card>

        <div className="space-y-2">
          <button
            type="submit"
            disabled={saving || uploading}
            className="btn-primary w-full disabled:opacity-50"
          >
            {saving
              ? 'Menyimpan...'
              : mode === 'edit'
              ? 'Simpan Perubahan'
              : values.status === 'published'
              ? 'Publikasikan'
              : 'Simpan Draft'}
          </button>
          <Link href="/admin/blog" className="btn-outline w-full !py-2.5 !text-xs">
            Batal
          </Link>
          {mode === 'edit' && post && (
            <div className="mt-4 rounded-xl bg-red-50 p-4 ring-1 ring-red-200">
              <p className="text-xs font-bold uppercase tracking-wider text-red-700">
                Zona Berbahaya
              </p>
              <p className="mt-1 text-xs text-red-600">
                Menghapus artikel akan menghilangkannya dari sistem secara permanen.
              </p>
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="mt-3 w-full rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
                >
                  Hapus Artikel
                </button>
              ) : (
                <div className="mt-3 grid gap-2">
                  <p className="text-xs font-semibold text-red-700">
                    Yakin ingin menghapus &quot;{post.title}&quot;?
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
