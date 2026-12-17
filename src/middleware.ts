import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const SESSION_COOKIE_NAME = 'wedding_session';
const secretKey = new TextEncoder().encode(
  process.env.SESSION_SECRET || 'ines_antonio_casamento_2027_segredo_ultra_seguro_e_encriptado_32ch'
);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow static files, Next.js internal files, images, and auth login endpoint
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/api/auth/login') ||
    pathname === '/favicon.ico'
  ) {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  let session: { authenticated: boolean; role: string } | null = null;

  if (token) {
    try {
      const { payload } = await jwtVerify(token, secretKey);
      if (payload.authenticated) {
        session = {
          authenticated: true,
          role: String(payload.role),
        };
      }
    } catch {
      session = null;
    }
  }

  // If visiting /login:
  if (pathname === '/login') {
    if (session) {
      return NextResponse.redirect(new URL('/', request.url));
    }
    return NextResponse.next();
  }

  // For all protected pages & APIs:
  if (!session) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json(
        { success: false, error: 'Não autorizado. Introduza o código de convite.' },
        { status: 401 }
      );
    }
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
