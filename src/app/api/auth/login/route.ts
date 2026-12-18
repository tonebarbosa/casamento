import { NextResponse } from 'next/server';
import { findCredentialByCode } from '@/lib/db';
import { signSessionToken, SESSION_COOKIE_NAME, SESSION_TTL_SECONDS } from '@/lib/auth';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 10;
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'unknown';
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const now = Date.now();
    const record = loginAttempts.get(ip);

    if (record && record.resetAt > now && record.count >= RATE_LIMIT_MAX_ATTEMPTS) {
      const retryAfter = Math.ceil((record.resetAt - now) / 1000);
      return NextResponse.json(
        { success: false, error: 'Demasiadas tentativas. Por favor aguarde alguns minutos.' },
        { status: 429, headers: { 'Retry-After': String(retryAfter) } }
      );
    }

    const body = await request.json();
    const { password } = body;

    if (!password || typeof password !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Por favor, introduza o código do convite.' },
        { status: 400 }
      );
    }

    const credential = await findCredentialByCode(password);

    if (!credential) {
      const nextCount = record && record.resetAt > now ? record.count + 1 : 1;
      loginAttempts.set(ip, {
        count: nextCount,
        resetAt: record && record.resetAt > now ? record.resetAt : now + RATE_LIMIT_WINDOW_MS,
      });
      return NextResponse.json(
        { success: false, error: 'Código de convite incorreto. Por favor, verifique o seu convite.' },
        { status: 401 }
      );
    }

    loginAttempts.delete(ip);

    const token = await signSessionToken(credential.role);

    const response = NextResponse.json({
      success: true,
      role: credential.role,
      message: 'Acesso concedido com sucesso.',
    });

    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: SESSION_TTL_SECONDS,
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, error: 'Ocorreu um erro ao processar o acesso. Tente novamente.' },
      { status: 500 }
    );
  }
}
