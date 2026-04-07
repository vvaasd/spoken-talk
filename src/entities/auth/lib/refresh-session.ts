import { type NextRequest } from 'next/server';
import { API_ROOT_PATH, API_ENDPOINTS } from '@/shared/api/const';
import { joinPaths } from '@/shared/lib/utils';
import { verifyToken } from './jwt';

export async function refreshAuthSession(request: NextRequest) {
  const refreshToken = request.cookies.get('refreshToken')?.value;
  if (!refreshToken) return null;

  try {
    const refreshPath =
      '/' + joinPaths(API_ROOT_PATH, API_ENDPOINTS.AUTH.REFRESH);
    const refreshUrl = new URL(refreshPath, request.url).toString();

    const refreshRes = await fetch(refreshUrl, {
      method: 'POST',
      headers: { Cookie: request.headers.get('cookie') || '' },
    });

    if (!refreshRes.ok) return null;

    const cookiesToSet = refreshRes.headers.getSetCookie();
    let newToken: string | null = null;

    for (const cookieStr of cookiesToSet) {
      if (cookieStr.startsWith('token=')) {
        newToken = cookieStr.split(';')[0].split('=')[1];
      }
    }

    if (!newToken) return null;

    const payload = await verifyToken(newToken);
    if (!payload) return null;

    // подменяем куку в текущем запросе для серверных компонентов Next.js
    const currentCookieHeader = request.headers.get('cookie') || '';
    const newCookieHeader = currentCookieHeader.replace(
      /token=[^;]+/,
      `token=${newToken}`
    );
    request.headers.set('cookie', newCookieHeader);

    return { payload, cookiesToSet };
  } catch (error) {
    console.error('Auto-refresh failed:', error);
    return null;
  }
}
