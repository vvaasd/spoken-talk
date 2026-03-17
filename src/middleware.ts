import { NextResponse, type NextRequest } from 'next/server';
import { verifyToken } from './shared/lib/auth/jwt';

const protectedPaths = ['/profile', '/dashboard'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const loginUrl = new URL('/login', request.url);

  const isProtectedPath = protectedPaths.some((path) =>
    pathname.startsWith(path)
  );

  if (isProtectedPath) {
    // Attempt to get token from cookies or authorization header
    let token = request.cookies.get('token')?.value;

    if (!token && request.headers.get('authorization')?.startsWith('Bearer ')) {
      token = request.headers.get('authorization')?.split(' ')[1];
    }

    if (!token) {
      return NextResponse.redirect(loginUrl);
    }

    try {
      const payload = await verifyToken(token);

      if (!payload) {
        return NextResponse.redirect(loginUrl);
      }

      // Optional: Add user information to headers for downstream access
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set('x-user-id', (payload.userId as string) || '');

      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });
    } catch {
      console.error('Middleware token verification failed');
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
