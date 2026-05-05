import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ApiError, apiHandler } from '@/lib/auth-server';
import { parseCategoryInput, slugify } from '@/lib/validators';

export const runtime = 'nodejs';

interface Ctx {
  params: { id: string };
}

export const PUT = apiHandler(async (req: Request, ctx: Ctx) => {
  const { categories } = db();
  const existing = categories.findById(ctx.params.id);
  if (!existing) throw new ApiError(404, 'Kategori tidak ditemukan.');

  const body = await req.json().catch(() => null);
  const input = parseCategoryInput(body);

  let slug = input.slug ? slugify(input.slug) : existing.slug;
  if (slug !== existing.slug) {
    const conflict = categories.findBy('slug', slug);
    if (conflict && conflict.id !== existing.id) {
      slug = `${slug}-${Date.now().toString(36)}`;
    }
  }

  const nameClash = categories.findBy('name', input.name);
  if (nameClash && nameClash.id !== existing.id) {
    throw new ApiError(409, 'Nama kategori sudah ada.');
  }

  const updated = categories.update(ctx.params.id, {
    name: input.name,
    slug,
    description: input.description ?? '',
  });
  return NextResponse.json({ category: updated });
});

export const DELETE = apiHandler(async (_req: Request, ctx: Ctx) => {
  const { categories, books } = db();
  const inUse = books.all().some((b) => b.categoryId === ctx.params.id);
  if (inUse) {
    throw new ApiError(
      409,
      'Kategori sedang digunakan oleh satu atau lebih buku. Pindahkan buku terlebih dahulu.',
    );
  }
  const ok = categories.delete(ctx.params.id);
  if (!ok) throw new ApiError(404, 'Kategori tidak ditemukan.');
  return NextResponse.json({ ok: true });
});
