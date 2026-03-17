import { NextRequest, NextResponse } from 'next/server';
import {
  signToken,
  verifyRefreshToken,
  setAccessTokenCookie,
  clearAuthCookies,
} from '@/shared/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const refreshToken = request.cookies.get('refreshToken')?.value;

    if (!refreshToken) {
      return NextResponse.json(
        { error: 'No refresh token provided' },
        { status: 401 }
      );
    }

    const tokenRecord = await verifyRefreshToken(refreshToken);

    if (!tokenRecord) {
      const errorResponse = NextResponse.json(
        { error: 'Invalid or expired refresh token' },
        { status: 401 }
      );

      clearAuthCookies(errorResponse);

      return errorResponse;
    }

    const newAccessToken = await signToken({ userId: tokenRecord.userId });

    const response = NextResponse.json({
      message: 'Token refreshed successfully',
    });

    setAccessTokenCookie(response, newAccessToken);

    return response;
  } catch (error) {
    console.error('Refresh token error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
