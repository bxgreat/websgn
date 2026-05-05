import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { apiHandler } from '@/lib/auth-server';

export const runtime = 'nodejs';

export const GET = apiHandler(async () => {
  const list = db().consultations.all();
  list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return NextResponse.json({ messages: list });
});
