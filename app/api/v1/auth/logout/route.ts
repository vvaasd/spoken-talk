import { type NextRequest, NextResponse } from 'next/server';
import { revokeRefreshToken, clearAuthCookies } from '@/shared/lib/auth';
import type { ApiResponse } from '@/shared/types';

export async function POST(request: NextRequest) {
  try {
    const refreshToken = request.cookies.get('refreshToken')?.value;

    if (refreshToken) {
      await revokeRefreshToken(refreshToken);
    }

    const response = NextResponse.json<ApiResponse>({
      message: 'Logged out successfully',
      data: null,
    });

    clearAuthCookies(response);

    return response;
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json<ApiResponse>(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
