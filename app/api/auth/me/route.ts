import { NextResponse } from 'next/server';
import { apiHandler, getSession } from '@/lib/auth-server';

export const runtime = 'nodejs';

export const GET = apiHandler(async () => {
  const session = await getSession();
  if (!session) return NextResponse.json({ user: null });
  return NextResponse.json({
    user: { id: session.sub, username: session.username, name: session.name },
  });
});
