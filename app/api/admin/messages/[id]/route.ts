import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { ApiError, apiHandler } from '@/lib/auth-server';
import { parseConsultationStatus } from '@/lib/validators';

export const runtime = 'nodejs';

interface Ctx {
  params: { id: string };
}

export const PATCH = apiHandler(async (req: Request, ctx: Ctx) => {
  const body = await req.json().catch(() => null);
  const status = parseConsultationStatus(body?.status);
  const updated = db().consultations.update(ctx.params.id, { status });
  if (!updated) throw new ApiError(404, 'Pesan tidak ditemukan.');
  return NextResponse.json({ message: updated });
});

export const DELETE = apiHandler(async (_req: Request, ctx: Ctx) => {
  const ok = db().consultations.delete(ctx.params.id);
  if (!ok) throw new ApiError(404, 'Pesan tidak ditemukan.');
  return NextResponse.json({ ok: true });
});
