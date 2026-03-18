import { NextResponse, type NextRequest } from 'next/server';
import { PRIVATE_ROUTER_PATHS, ROUTER_PATHS } from '@/shared/const';
import {
  getTokenFromRequest,
  verifyToken,
  refreshAuthSession,
} from '@/shared/lib/auth';

const protectedPaths = PRIVATE_ROUTER_PATHS.map(
  (path) => ROUTER_PATHS.HOME + path
);

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtectedPath = protectedPaths.some((path) =>
    pathname.startsWith(path)
  );

  if (!isProtectedPath) {
    return NextResponse.next();
  }

  const loginUrl = new URL(ROUTER_PATHS.HOME + ROUTER_PATHS.LOGIN, request.url);

  const token = getTokenFromRequest(request);
  let payload = token ? await verifyToken(token) : null;
  let newCookies: string[] = [];

  if (!payload) {
    const refreshResult = await refreshAuthSession(request);

    if (!refreshResult) {
      const redirect = NextResponse.redirect(loginUrl);
      redirect.cookies.delete('token');
      redirect.cookies.delete('refreshToken');
      return redirect;
    }

    payload = refreshResult.payload;
    newCookies = refreshResult.cookiesToSet;
  }

  request.headers.set('x-user-id', (payload.userId as string) || '');

  const response = NextResponse.next({
    request: { headers: request.headers },
  });

  newCookies.forEach((cookie) => response.headers.append('Set-Cookie', cookie));

  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
