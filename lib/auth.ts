import { SignJWT, jwtVerify } from 'jose';

export const SESSION_COOKIE = 'sgn_session';
const JWT_ISSUER = 'sgn-admin';
const JWT_AUDIENCE = 'sgn-admin';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface SessionPayload {
  sub: string; // admin id
  username: string;
  name: string;
}

function getSecret(): Uint8Array {
  const secret =
    process.env.ADMIN_JWT_SECRET ||
    'sgn-dev-secret-change-me-please-1234567890abcdefghij';
  return new TextEncoder().encode(secret);
}

export async function signSession(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuer(JWT_ISSUER)
    .setAudience(JWT_AUDIENCE)
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(getSecret());
}

export async function verifySession(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret(), {
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
    });
    if (
      typeof payload.sub === 'string' &&
      typeof (payload as any).username === 'string' &&
      typeof (payload as any).name === 'string'
    ) {
      return {
        sub: payload.sub,
        username: (payload as any).username,
        name: (payload as any).name,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  path: '/',
  secure: process.env.NODE_ENV === 'production',
  maxAge: SESSION_TTL_SECONDS,
};
