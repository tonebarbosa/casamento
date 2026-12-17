import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

export const SESSION_COOKIE_NAME = 'wedding_session';
export const SESSION_TTL_SECONDS = 15 * 24 * 60 * 60; // 15 days in seconds

const secretKey = new TextEncoder().encode(
  process.env.SESSION_SECRET || 'ines_antonio_casamento_2027_segredo_ultra_seguro_e_encriptado_32ch'
);

export interface SessionPayload {
  authenticated: boolean;
  role: 'STANDARD' | 'VIP_ALOJAMENTO';
}

export async function signSessionToken(role: 'STANDARD' | 'VIP_ALOJAMENTO'): Promise<string> {
  const token = await new SignJWT({
    authenticated: true,
    role,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(secretKey);

  return token;
}

export async function verifySessionToken(token?: string): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey);
    if (payload.authenticated && (payload.role === 'STANDARD' || payload.role === 'VIP_ALOJAMENTO')) {
      return {
        authenticated: true,
        role: payload.role as 'STANDARD' | 'VIP_ALOJAMENTO',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function getCurrentSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
