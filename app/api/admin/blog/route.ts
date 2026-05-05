import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ApiError, apiHandler } from '@/lib/auth-server';
import { parseBlogPostInput, resolvePublishedAt, slugify } from '@/lib/validators';

export const runtime = 'nodejs';

export const GET = apiHandler(async () => {
  const list = db().blogPosts.all();
  list.sort((a, b) => {
    // Published posts first (sorted by publishedAt desc), then drafts by updatedAt desc.
    const aRef = a.publishedAt ?? a.updatedAt;
    const bRef = b.publishedAt ?? b.updatedAt;
    return bRef.localeCompare(aRef);
  });
  return NextResponse.json({ posts: list });
});

export const POST = apiHandler(async (req: Request) => {
  const body = await req.json().catch(() => null);
  const input = parseBlogPostInput(body);
  const { blogPosts } = db();

  // Slug logic: prefer explicit slug; otherwise derive from title.
  let slug = input.slug ?? slugify(input.title);
  // Enforce uniqueness — append a short suffix on collision.
  if (blogPosts.findBy('slug', slug)) {
    slug = `${slug}-${Date.now().toString(36)}`;
  }

  const publishedAt = resolvePublishedAt(input.status, input.publishedAt, null);

  const created = blogPosts.insert({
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

  return NextResponse.json({ post: created }, { status: 201 });
});
