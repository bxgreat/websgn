import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ApiError, apiHandler } from '@/lib/auth-server';
import { parseBookInput, slugify } from '@/lib/validators';

export const runtime = 'nodejs';

interface Ctx {
  params: { id: string };
}

export const GET = apiHandler(async (_req: Request, ctx: Ctx) => {
  const book = db().books.findById(ctx.params.id);
  if (!book) throw new ApiError(404, 'Buku tidak ditemukan.');
  return NextResponse.json({ book });
});

export const PUT = apiHandler(async (req: Request, ctx: Ctx) => {
  const { books, categories } = db();
  const existing = books.findById(ctx.params.id);
  if (!existing) throw new ApiError(404, 'Buku tidak ditemukan.');

  const body = await req.json().catch(() => null);
  const input = parseBookInput(body);

  if (!categories.findById(input.categoryId)) {
    throw new ApiError(400, 'Kategori tidak ditemukan.');
  }

  let slug = input.slug ?? existing.slug;
  if (slug !== existing.slug) {
    slug = slugify(slug);
    const conflict = books.findBy('slug', slug);
    if (conflict && conflict.id !== existing.id) {
      slug = `${slug}-${Date.now().toString(36)}`;
    }
  }

  const updated = books.update(ctx.params.id, {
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

  return NextResponse.json({ book: updated });
});

export const DELETE = apiHandler(async (_req: Request, ctx: Ctx) => {
  const ok = db().books.delete(ctx.params.id);
  if (!ok) throw new ApiError(404, 'Buku tidak ditemukan.');
  return NextResponse.json({ ok: true });
});
