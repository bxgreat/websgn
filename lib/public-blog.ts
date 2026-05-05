import { db } from '@/lib/db';
import type { BlogPost } from '@/data/blog';
import type { BlogPostRow } from '@/lib/db/schema';

/**
 * Adapter from admin DB rows -> public BlogPost shape used by /blog pages.
 * Keeps backward compatibility with the original static seed structure
 * (paragraphs[] for content, gradient cover, readMinutes).
 */

const DEFAULT_GRADIENT = 'linear-gradient(135deg, #1f3567 0%, #0e1a36 100%)';

function categoryGradient(category: string): { gradient: string; textColor: 'light' | 'dark' } {
  // Stable color picks per category — gives uploaded-cover-less posts variety.
  const map: Record<string, { gradient: string; textColor: 'light' | 'dark' }> = {
    'Tips Menulis': { gradient: 'linear-gradient(135deg, #d4a017 0%, #b27d10 100%)', textColor: 'dark' },
    'Industri Buku': { gradient: 'linear-gradient(135deg, #16264c 0%, #081024 100%)', textColor: 'light' },
    Inspirasi: { gradient: 'linear-gradient(135deg, #4d6aa6 0%, #1f3567 100%)', textColor: 'light' },
    'Self Publishing': { gradient: 'linear-gradient(135deg, #ffffff 0%, #dae3f1 100%)', textColor: 'dark' },
  };
  return map[category] ?? { gradient: DEFAULT_GRADIENT, textColor: 'light' };
}

function estimateReadMinutes(content: string): number {
  const words = content.trim().split(/\s+/).length;
  // Indonesian readers: ~220 wpm. Round up, minimum 1.
  return Math.max(1, Math.round(words / 220));
}

function rowToPublic(row: BlogPostRow): BlogPost & {
  id: string;
  coverImage: string | null;
  tags: string[];
} {
  const fallback = categoryGradient(row.category);
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    // split paragraphs by blank lines OR single newlines (keep both useful)
    content: row.content
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean),
    category: row.category,
    author: row.author,
    publishedAt: row.publishedAt ?? row.updatedAt,
    readMinutes: estimateReadMinutes(row.content),
    coverGradient: row.coverGradient ?? fallback.gradient,
    coverTextColor: row.coverTextColor ?? fallback.textColor,
    coverImage: row.coverImage,
    tags: row.tags,
  };
}

export type PublicBlogPost = ReturnType<typeof rowToPublic>;

export function getPublishedPosts(): PublicBlogPost[] {
  const { blogPosts } = db();
  return blogPosts
    .all()
    .filter((p) => p.status === 'published' && p.publishedAt)
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))
    .map(rowToPublic);
}

export function getPublishedPostBySlug(slug: string): PublicBlogPost | undefined {
  const { blogPosts } = db();
  const row = blogPosts.findBy('slug', slug);
  if (!row || row.status !== 'published' || !row.publishedAt) return undefined;
  return rowToPublic(row);
}

export function getPublicBlogCategories(): string[] {
  const set = new Set<string>();
  for (const p of getPublishedPosts()) set.add(p.category);
  return ['Semua', ...Array.from(set).sort()];
}

export function getRelatedPublishedPosts(
  slug: string,
  limit = 3,
): PublicBlogPost[] {
  const all = getPublishedPosts();
  const current = all.find((p) => p.slug === slug);
  if (!current) return [];
  const related = all.filter((p) => p.slug !== slug && p.category === current.category);
  if (related.length >= limit) return related.slice(0, limit);
  // pad with other recent posts
  const rest = all.filter((p) => p.slug !== slug && p.category !== current.category);
  return [...related, ...rest].slice(0, limit);
}
