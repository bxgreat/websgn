import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { SESSION_COOKIE, sessionCookieOptions, signSession } from '@/lib/auth';
import { apiHandler } from '@/lib/auth-server';

export const runtime = 'nodejs';

export const POST = apiHandler(async (req: Request) => {
  const body = await req.json().catch(() => null);
  const username = String(body?.username ?? '').trim().toLowerCase();
  const password = String(body?.password ?? '');
  if (!username || !password) {
    return NextResponse.json(
      { error: 'Username dan password wajib diisi.' },
      { status: 400 },
    );
  }

  const admin = db().admins.findBy('username', username);
  if (!admin || !bcrypt.compareSync(password, admin.passwordHash)) {
    return NextResponse.json(
      { error: 'Username atau password salah.' },
      { status: 401 },
    );
  }

  const token = await signSession({
    sub: admin.id,
    username: admin.username,
    name: admin.name,
  });

  const res = NextResponse.json({
    ok: true,
    user: { id: admin.id, username: admin.username, name: admin.name },
  });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions);
  return res;
});
