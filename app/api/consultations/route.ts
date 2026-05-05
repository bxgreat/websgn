import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { apiHandler } from '@/lib/auth-server';
import { parseConsultationInput } from '@/lib/validators';

export const runtime = 'nodejs';

/**
 * Public endpoint — used by the consultation form on the marketing site.
 * No auth required. Simple length-based rate-limit-ish guard via validator.
 */
export const POST = apiHandler(async (req: Request) => {
  const body = await req.json().catch(() => null);
  const input = parseConsultationInput(body);
  const created = db().consultations.insert({
    name: input.name,
    phone: input.phone,
    email: input.email,
    topic: input.topic,
    message: input.message,
    status: 'new',
  });
  return NextResponse.json(
    { ok: true, id: created.id },
    { status: 201 },
  );
});
