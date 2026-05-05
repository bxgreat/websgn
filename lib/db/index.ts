import bcrypt from 'bcryptjs';
import { Store } from './store';
import {
  AdminRow,
  BlogPostRow,
  BookRow,
  CategoryRow,
  ConsultationRow,
} from './schema';
import { books as seedBooks } from '@/data/books';
import { blogPosts as seedBlog } from '@/data/blog';

/**
 * Seeds — only run on the very first request (when JSON files don't exist).
 * Subsequent edits via the admin panel persist to disk.
 */

function seedAdmins(): AdminRow[] {
  const now = new Date().toISOString();
  // Default password: "admin123" — change after first login.
  const passwordHash = bcrypt.hashSync('admin123', 10);
  return [
    {
      id: 'admin-root',
      username: 'admin',
      passwordHash,
      name: 'Administrator',
      createdAt: now,
      updatedAt: now,
    },
  ];
}

const SEED_CATEGORIES = [
  { name: 'Fiksi', slug: 'fiksi', description: 'Novel, cerpen, dan karya fiksi.' },
  { name: 'Non-Fiksi', slug: 'non-fiksi', description: 'Esai, kajian, laporan, dan reportase.' },
  { name: 'Anak', slug: 'anak', description: 'Buku untuk pembaca usia anak.' },
  { name: 'Akademik', slug: 'akademik', description: 'Buku ajar dan referensi.' },
  { name: 'Religi', slug: 'religi', description: 'Buku keagamaan dan spiritualitas.' },
  { name: 'Biografi', slug: 'biografi', description: 'Memoar dan kisah hidup.' },
  { name: 'Puisi', slug: 'puisi', description: 'Antologi puisi dan sastra.' },
  { name: 'Bisnis', slug: 'bisnis', description: 'Bisnis, manajemen, self-improvement.' },
];

function seedCategories(): CategoryRow[] {
  const now = new Date().toISOString();
  return SEED_CATEGORIES.map((c, i) => ({
    id: `cat-${c.slug}`,
    name: c.name,
    slug: c.slug,
    description: c.description,
    createdAt: now,
    updatedAt: new Date(Date.now() + i).toISOString(),
  }));
}

function seedBooksData(categories: CategoryRow[]): BookRow[] {
  const now = new Date().toISOString();
  const catBySlug = new Map(categories.map((c) => [c.slug, c]));
  const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9-]+/g, '-');
  return seedBooks.map((b, i) => {
    const cat = catBySlug.get(slugify(b.category)) ?? categories[0];
    return {
      id: `book-${b.slug}`,
      slug: b.slug,
      title: b.title,
      author: b.author,
      categoryId: cat.id,
      isbn: b.isbn,
      publishedYear: b.publishedYear,
      synopsis: b.synopsis,
      price: b.price,
      coverUrl: '', // no uploaded cover; UI will fall back to gradient
      coverGradient: b.coverGradient,
      coverTextColor: b.coverTextColor,
      purchaseUrl: '',
      status: 'published',
      createdAt: now,
      updatedAt: new Date(Date.now() + i).toISOString(),
    };
  });
}

function seedBlogPosts(): BlogPostRow[] {
  // Convert legacy paragraphs[] -> single text with blank-line paragraph separators.
  return seedBlog.map((p, i) => {
    const isoDate = new Date(`${p.publishedAt}T09:00:00.000Z`).toISOString();
    return {
      id: `post-${p.slug}`,
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      content: p.content.join('\n\n'),
      coverImage: null,
      coverGradient: p.coverGradient,
      coverTextColor: p.coverTextColor,
      category: p.category,
      tags: [],
      author: p.author,
      status: 'published',
      publishedAt: isoDate,
      createdAt: isoDate,
      updatedAt: new Date(new Date(isoDate).getTime() + i).toISOString(),
    };
  });
}

// Lazy singleton stores. We initialize stores in deterministic order so seeds resolve.
let _stores: {
  admins: Store<AdminRow>;
  categories: Store<CategoryRow>;
  books: Store<BookRow>;
  consultations: Store<ConsultationRow>;
  blogPosts: Store<BlogPostRow>;
} | null = null;

export function db() {
  if (_stores) return _stores;

  const categories = new Store<CategoryRow>('categories', seedCategories);
  // Force-load categories first so seedBooks can reference them.
  const cats = categories.all();
  const books = new Store<BookRow>('books', () => seedBooksData(cats));
  const admins = new Store<AdminRow>('admins', seedAdmins);
  const consultations = new Store<ConsultationRow>('consultations', () => []);
  const blogPosts = new Store<BlogPostRow>('blogPosts', seedBlogPosts);
  // touch each store once to trigger seed
  admins.all();
  books.all();
  consultations.all();
  blogPosts.all();
  _stores = { admins, categories, books, consultations, blogPosts };
  return _stores;
}
