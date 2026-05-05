import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ApiError, apiHandler } from '@/lib/auth-server';
import { parseBookInput, slugify } from '@/lib/validators';

export const runtime = 'nodejs';

export const GET = apiHandler(async () => {
  const { books, categories } = db();
  const cats = categories.all();
  const list = books.all().map((b) => ({
    ...b,
    category: cats.find((c) => c.id === b.categoryId)?.name ?? 'Tanpa Kategori',
  }));
  list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  return NextResponse.json({ books: list });
});

export const POST = apiHandler(async (req: Request) => {
  const body = await req.json().catch(() => null);
  const input = parseBookInput(body);
  const { books, categories } = db();

  if (!categories.findById(input.categoryId)) {
    throw new ApiError(400, 'Kategori tidak ditemukan.');
  }

  let slug = input.slug ?? slugify(input.title);
  // ensure unique
  if (books.findBy('slug', slug)) {
    slug = `${slug}-${Date.now().toString(36)}`;
  }

  const created = books.insert({
    slug,
    title: input.title,
    author: input.author,
    categoryId: input.categoryId,
    isbn: input.isbn,
    publishedYear: input.publishedYear,
    synopsis: input.synopsis,
    price: input.price,
    coverUrl: input.coverUrl,
    purchaseUrl: input.purchaseUrl,
    status: input.status,
  });

  return NextResponse.json({ book: created }, { status: 201 });
});
