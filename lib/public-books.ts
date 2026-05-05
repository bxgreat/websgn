import { db } from '@/lib/db';
import type { Book } from '@/data/books';

/**
 * Adapt admin DB rows to the shape the public marketing pages expect.
 *
 * The original public pages were authored against the static `data/books.ts`
 * shape; this adapter keeps that shape stable so we don't have to rewrite
 * every public page.
 */
export function getPublicBooks(): Book[] {
  const { books, categories } = db();
  const cats = new Map(categories.all().map((c) => [c.id, c]));
  return books
    .all()
    .filter((b) => b.status === 'published')
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .map<Book>((b) => ({
      slug: b.slug,
      title: b.title,
      author: b.author,
      category: cats.get(b.categoryId)?.name ?? 'Tanpa Kategori',
      price: b.price,
      pages: 0, // legacy field — not stored in admin schema
      isbn: b.isbn,
      publishedYear: b.publishedYear,
      language: 'Bahasa Indonesia',
      size: '-',
      description: b.synopsis.slice(0, 160),
      synopsis: b.synopsis,
      coverGradient:
        b.coverGradient ??
        'linear-gradient(135deg, #1f3567 0%, #0e1a36 100%)',
      coverTextColor: b.coverTextColor ?? 'light',
      // store uploaded cover URL in a non-typed escape hatch — we'll
      // expose it via a parallel object below for the cards.
    }))
    .map((book, i, all) => {
      // Re-attach the original cover URL as an extra prop using a Proxy-ish merge.
      // We attach via `Object.assign` so consumers that read `coverUrl` can use it.
      const row = books
        .all()
        .filter((x) => x.status === 'published')
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[i];
      return Object.assign(book, { coverUrl: row?.coverUrl ?? '' });
    });
}

export function getPublicBookBySlug(slug: string): (Book & { coverUrl?: string }) | undefined {
  return getPublicBooks().find((b) => b.slug === slug);
}

export function getPublicCategories(): string[] {
  const { categories } = db();
  return ['Semua', ...categories.all().map((c) => c.name).sort()];
}

export function getRelatedPublicBooks(slug: string, limit = 4): Book[] {
  const all = getPublicBooks();
  const current = all.find((b) => b.slug === slug);
  if (!current) return [];
  return all
    .filter((b) => b.slug !== slug && b.category === current.category)
    .slice(0, limit);
}
