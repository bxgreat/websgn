/**
 * Server-only auth helpers — used by API routes / server components.
 * Imports `next/headers` so this file MUST NOT be imported from middleware
 * (Edge runtime) or client components.
 */
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import {
  SESSION_COOKIE,
  SessionPayload,
  verifySession,
} from './auth';

export async function getSession(): Promise<SessionPayload | null> {
  const cookie = cookies().get(SESSION_COOKIE);
  if (!cookie?.value) return null;
  return verifySession(cookie.value);
}

export async function requireSession(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) {
    throw new ApiError(401, 'Unauthorized');
  }
  return session;
}

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/** Wrap an API handler so thrown ApiError responds with proper status. */
export function apiHandler<T extends (...args: any[]) => Promise<Response>>(
  fn: T,
): T {
  return (async (...args: Parameters<T>) => {
    try {
      return await fn(...args);
    } catch (err) {
      if (err instanceof ApiError) {
        return NextResponse.json(
          { error: err.message },
          { status: err.status },
        );
      }
      console.error('[api]', err);
      return NextResponse.json(
        { error: 'Internal server error' },
        { status: 500 },
      );
    }
  }) as T;
}
