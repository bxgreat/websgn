import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ApiError, apiHandler } from '@/lib/auth-server';
import { parseBlogPostInput, resolvePublishedAt, slugify } from '@/lib/validators';

export const runtime = 'nodejs';

interface Ctx {
  params: { id: string };
}

export const GET = apiHandler(async (_req: Request, ctx: Ctx) => {
  const post = db().blogPosts.findById(ctx.params.id);
  if (!post) throw new ApiError(404, 'Artikel tidak ditemukan.');
  return NextResponse.json({ post });
});

export const PUT = apiHandler(async (req: Request, ctx: Ctx) => {
  const { blogPosts } = db();
  const existing = blogPosts.findById(ctx.params.id);
  if (!existing) throw new ApiError(404, 'Artikel tidak ditemukan.');

  const body = await req.json().catch(() => null);
  const input = parseBlogPostInput(body);

  // Slug update: only re-evaluate if explicitly provided & changed.
  let slug = existing.slug;
  if (input.slug && input.slug !== existing.slug) {
    slug = slugify(input.slug);
    const conflict = blogPosts.findBy('slug', slug);
    if (conflict && conflict.id !== existing.id) {
      slug = `${slug}-${Date.now().toString(36)}`;
    }
  }

  const publishedAt = resolvePublishedAt(
    input.status,
    input.publishedAt,
    existing.publishedAt,
  );

  const updated = blogPosts.update(ctx.params.id, {
    slug,
    title: input.title,
    excerpt: input.excerpt,
    content: input.content,
    coverImage: input.coverImage,
    category: input.category,
    tags: input.tags,
    author: input.author,
    status: input.status,
    publishedAt,
  });

  return NextResponse.json({ post: updated });
});

export const DELETE = apiHandler(async (_req: Request, ctx: Ctx) => {
  const ok = db().blogPosts.delete(ctx.params.id);
  if (!ok) throw new ApiError(404, 'Artikel tidak ditemukan.');
  return NextResponse.json({ ok: true });
});
