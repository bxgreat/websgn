import type { Row } from './store';

export interface AdminRow extends Row {
  username: string;
  passwordHash: string;
  name: string;
}

export interface CategoryRow extends Row {
  name: string;
  slug: string;
  description?: string;
}

export type BookStatus = 'draft' | 'published';

export interface BookRow extends Row {
  slug: string;
  title: string;
  author: string;
  categoryId: string;
  isbn: string;
  publishedYear: number;
  synopsis: string;
  price: number;
  coverUrl: string; // can be a static gradient marker or /uploads/... URL
  coverGradient?: string; // optional CSS gradient for fallback cover
  coverTextColor?: 'light' | 'dark';
  purchaseUrl: string;
  status: BookStatus;
}

export type ConsultationStatus = 'new' | 'read' | 'replied' | 'archived';

export interface ConsultationRow extends Row {
  name: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
  status: ConsultationStatus;
}

export type BlogPostStatus = 'draft' | 'published';

export interface BlogPostRow extends Row {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // raw text; paragraphs separated by blank lines
  coverImage: string | null;
  category: string;
  tags: string[];
  author: string;
  status: BlogPostStatus;
  publishedAt: string | null; // ISO timestamp
  // Optional design tokens preserved from the static seed so legacy posts
  // keep their gradient covers when no upload is provided.
  coverGradient?: string;
  coverTextColor?: 'light' | 'dark';
}
