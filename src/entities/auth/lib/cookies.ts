import { type NextResponse } from 'next/server';
import { isProduction } from '@/shared/const';
import { ACCESS_TOKEN_MAX_AGE, REFRESH_TOKEN_MAX_AGE } from '../const';

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: 'lax' as const,
  path: '/',
};

export function setAuthCookies(
  response: NextResponse,
  accessToken: string,
  refreshToken: string,
  rememberMe: boolean = true
) {
  response.cookies.set('token', accessToken, {
    ...cookieOptions,
    ...(rememberMe && { maxAge: ACCESS_TOKEN_MAX_AGE }),
  });

  response.cookies.set('refreshToken', refreshToken, {
    ...cookieOptions,
    ...(rememberMe && { maxAge: REFRESH_TOKEN_MAX_AGE }),
  });
}

export function setAccessTokenCookie(
  response: NextResponse,
  accessToken: string
) {
  response.cookies.set('token', accessToken, {
    ...cookieOptions,
    maxAge: ACCESS_TOKEN_MAX_AGE,
  });
}

export function clearAuthCookies(response: NextResponse) {
  response.cookies.set('token', '', {
    ...cookieOptions,
    maxAge: 0,
  });

  response.cookies.set('refreshToken', '', {
    ...cookieOptions,
    maxAge: 0,
  });
}
