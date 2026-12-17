import { NextResponse } from 'next/server';
import { findCredentialByCode } from '@/lib/db';
import { signSessionToken, SESSION_COOKIE_NAME, SESSION_TTL_SECONDS } from '@/lib/auth';

export async function POST(request: Request) {
  try {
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
      return NextResponse.json(
        { success: false, error: 'Código de convite incorreto. Por favor, verifique o seu convite.' },
        { status: 401 }
      );
    }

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
