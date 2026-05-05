import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ApiError, apiHandler } from '@/lib/auth-server';
import { parseCategoryInput, slugify } from '@/lib/validators';

export const runtime = 'nodejs';

export const GET = apiHandler(async () => {
  const { categories, books } = db();
  const all = categories.all();
  const counts = new Map<string, number>();
  for (const b of books.all()) {
    counts.set(b.categoryId, (counts.get(b.categoryId) ?? 0) + 1);
  }
  const list = all.map((c) => ({ ...c, bookCount: counts.get(c.id) ?? 0 }));
  list.sort((a, b) => a.name.localeCompare(b.name));
  return NextResponse.json({ categories: list });
});

export const POST = apiHandler(async (req: Request) => {
  const body = await req.json().catch(() => null);
  const input = parseCategoryInput(body);
  const { categories } = db();

  let slug = input.slug ? slugify(input.slug) : slugify(input.name);
  if (categories.findBy('slug', slug)) {
    slug = `${slug}-${Date.now().toString(36)}`;
  }
  if (categories.findBy('name', input.name)) {
    throw new ApiError(409, 'Nama kategori sudah ada.');
  }

  const created = categories.insert({
    name: input.name,
    slug,
    description: input.description,
  });
  return NextResponse.json({ category: created }, { status: 201 });
});
