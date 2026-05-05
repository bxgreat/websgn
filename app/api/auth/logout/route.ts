import { NextResponse } from 'next/server';
import { SESSION_COOKIE } from '@/lib/auth';
import { apiHandler } from '@/lib/auth-server';

export const runtime = 'nodejs';

export const POST = apiHandler(async () => {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return res;
});
