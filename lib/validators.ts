import { ApiError } from './auth-server';
import type {
  BlogPostStatus,
  BookStatus,
  ConsultationStatus,
} from './db/schema';

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || `item-${Date.now()}`;
}

function expectString(v: unknown, field: string, opts: { min?: number; max?: number; optional?: boolean } = {}): string {
  if (v == null || v === '') {
    if (opts.optional) return '';
    throw new ApiError(400, `Field "${field}" wajib diisi.`);
  }
  if (typeof v !== 'string') throw new ApiError(400, `Field "${field}" harus berupa teks.`);
  const s = v.trim();
  if (opts.min !== undefined && s.length < opts.min) {
    throw new ApiError(400, `Field "${field}" minimal ${opts.min} karakter.`);
  }
  if (opts.max !== undefined && s.length > opts.max) {
    throw new ApiError(400, `Field "${field}" maksimal ${opts.max} karakter.`);
  }
  return s;
}

function expectNumber(v: unknown, field: string, opts: { min?: number; max?: number; integer?: boolean; optional?: boolean } = {}): number {
  if (v === '' || v == null) {
    if (opts.optional) return 0;
    throw new ApiError(400, `Field "${field}" wajib diisi.`);
  }
  const n = typeof v === 'string' ? Number(v) : (v as number);
  if (typeof n !== 'number' || Number.isNaN(n)) throw new ApiError(400, `Field "${field}" harus berupa angka.`);
  if (opts.integer && !Number.isInteger(n)) throw new ApiError(400, `Field "${field}" harus bilangan bulat.`);
  if (opts.min !== undefined && n < opts.min) throw new ApiError(400, `Field "${field}" minimal ${opts.min}.`);
  if (opts.max !== undefined && n > opts.max) throw new ApiError(400, `Field "${field}" maksimal ${opts.max}.`);
  return n;
}

const BOOK_STATUSES: BookStatus[] = ['draft', 'published'];
const CONSULTATION_STATUSES: ConsultationStatus[] = ['new', 'read', 'replied', 'archived'];

export interface BookInput {
  title: string;
  author: string;
  categoryId: string;
  isbn: string;
  publishedYear: number;
  synopsis: string;
  price: number;
  coverUrl: string;
  purchaseUrl: string;
  status: BookStatus;
  slug?: string;
}

export function parseBookInput(raw: any): BookInput {
  const title = expectString(raw?.title, 'Judul', { min: 2, max: 200 });
  const author = expectString(raw?.author, 'Penulis', { min: 2, max: 100 });
  const categoryId = expectString(raw?.categoryId, 'Kategori', { min: 1 });
  const isbn = expectString(raw?.isbn, 'ISBN', { min: 6, max: 32 });
  const publishedYear = expectNumber(raw?.publishedYear, 'Tahun terbit', {
    integer: true,
    min: 1900,
    max: new Date().getFullYear() + 2,
  });
  const synopsis = expectString(raw?.synopsis, 'Sinopsis', { min: 10, max: 8000 });
  const price = expectNumber(raw?.price, 'Harga', { integer: true, min: 0 });
  const coverUrl = expectString(raw?.coverUrl, 'Cover', { optional: true, max: 500 });
  const purchaseUrl = expectString(raw?.purchaseUrl, 'Link pembelian', { optional: true, max: 500 });
  const statusRaw = expectString(raw?.status, 'Status', { optional: true });
  const status: BookStatus = (BOOK_STATUSES as string[]).includes(statusRaw) ? (statusRaw as BookStatus) : 'draft';
  const slugRaw = expectString(raw?.slug, 'Slug', { optional: true });
  return {
    title,
    author,
    categoryId,
    isbn,
    publishedYear,
    synopsis,
    price,
    coverUrl,
    purchaseUrl,
    status,
    slug: slugRaw ? slugify(slugRaw) : undefined,
  };
}

export interface CategoryInput {
  name: string;
  slug?: string;
  description?: string;
}

export function parseCategoryInput(raw: any): CategoryInput {
  const name = expectString(raw?.name, 'Nama kategori', { min: 2, max: 60 });
  const slug = raw?.slug ? expectString(raw?.slug, 'Slug', { max: 80 }) : undefined;
  const description = raw?.description
    ? expectString(raw?.description, 'Deskripsi', { max: 500 })
    : '';
  return { name, slug, description };
}

export interface ConsultationInput {
  name: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
}

export function parseConsultationInput(raw: any): ConsultationInput {
  const name = expectString(raw?.name, 'Nama', { min: 2, max: 100 });
  const phone = expectString(raw?.phone, 'Telepon', { min: 6, max: 30 });
  const email = expectString(raw?.email, 'Email', { min: 5, max: 120 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new ApiError(400, 'Format email tidak valid.');
  }
  const topic = expectString(raw?.topic, 'Topik', { optional: true, max: 100 });
  const message = expectString(raw?.message, 'Pesan', { min: 5, max: 3000 });
  return { name, phone, email, topic, message };
}

export function parseConsultationStatus(raw: any): ConsultationStatus {
  const v = String(raw ?? '');
  if (!(CONSULTATION_STATUSES as string[]).includes(v)) {
    throw new ApiError(400, 'Status tidak valid.');
  }
  return v as ConsultationStatus;
}

const BLOG_STATUSES: BlogPostStatus[] = ['draft', 'published'];

export interface BlogPostInput {
  title: string;
  slug?: string; // optional — server will generate / dedupe if missing
  excerpt: string;
  content: string;
  coverImage: string | null;
  category: string;
  tags: string[];
  author: string;
  status: BlogPostStatus;
  /**
   * Optional override. When omitted and status=published, the server fills it with
   * the current timestamp. When status=draft, server stores null regardless.
   */
  publishedAt: string | null;
}

function parseTags(raw: any): string[] {
  if (Array.isArray(raw)) {
    return raw
      .map((t) => String(t).trim())
      .filter(Boolean)
      .filter((t, i, all) => all.indexOf(t) === i)
      .slice(0, 20);
  }
  if (typeof raw === 'string') {
    return raw
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .filter((t, i, all) => all.indexOf(t) === i)
      .slice(0, 20);
  }
  return [];
}

function parseIsoDateOrNull(raw: any, field: string): string | null {
  if (raw == null || raw === '') return null;
  const s = typeof raw === 'string' ? raw : String(raw);
  // accept YYYY-MM-DD or full ISO
  const d = new Date(s.length === 10 ? `${s}T09:00:00.000Z` : s);
  if (Number.isNaN(d.getTime())) {
    throw new ApiError(400, `Field "${field}" bukan tanggal yang valid.`);
  }
  return d.toISOString();
}

export function parseBlogPostInput(raw: any): BlogPostInput {
  const title = expectString(raw?.title, 'Judul', { min: 3, max: 200 });
  const slug = raw?.slug ? slugify(expectString(raw.slug, 'Slug', { max: 120 })) : undefined;
  const excerpt = expectString(raw?.excerpt, 'Ringkasan', { min: 10, max: 500 });
  const content = expectString(raw?.content, 'Konten', { min: 30, max: 60000 });
  const coverImage = raw?.coverImage
    ? expectString(raw.coverImage, 'Cover image', { max: 500 })
    : null;
  const category = expectString(raw?.category, 'Kategori', { min: 2, max: 60 });
  const author = expectString(raw?.author, 'Penulis', { min: 2, max: 80 });
  const tags = parseTags(raw?.tags);

  const statusRaw = expectString(raw?.status, 'Status', { optional: true });
  const status: BlogPostStatus = (BLOG_STATUSES as string[]).includes(statusRaw)
    ? (statusRaw as BlogPostStatus)
    : 'draft';

  const publishedAt = parseIsoDateOrNull(raw?.publishedAt, 'Tanggal publikasi');

  return {
    title,
    slug,
    excerpt,
    content,
    coverImage,
    category,
    tags,
    author,
    status,
    publishedAt,
  };
}

/**
 * Apply business rules:
 *   - status=draft → publishedAt is always null
 *   - status=published & publishedAt missing → fill with `now`
 *   - status=published & publishedAt provided → keep as-is
 */
export function resolvePublishedAt(
  status: BlogPostStatus,
  requestedPublishedAt: string | null,
  existingPublishedAt: string | null = null,
): string | null {
  if (status === 'draft') return null;
  if (requestedPublishedAt) return requestedPublishedAt;
  if (existingPublishedAt) return existingPublishedAt;
  return new Date().toISOString();
}
