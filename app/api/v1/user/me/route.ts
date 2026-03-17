import { NextRequest, NextResponse } from 'next/server';
import type { User } from '@/entities/user';
import { verifyToken } from '@/shared/lib/auth';
import { prisma } from '@/shared/lib/db';
import type { ApiResponse } from '@/shared/types';

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value;

    if (!token) {
      return NextResponse.json<ApiResponse>(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const payload = await verifyToken(token);

    if (!payload || !payload.userId) {
      return NextResponse.json<ApiResponse>(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.userId as string },
      select: { id: true, email: true, nickname: true },
    });

    if (!user) {
      return NextResponse.json<ApiResponse>(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json<ApiResponse<User>>({ data: user });
  } catch (error) {
    console.error('Auth me error:', error);
    return NextResponse.json<ApiResponse>(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
