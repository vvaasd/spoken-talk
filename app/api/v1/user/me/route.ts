import { NextRequest, NextResponse } from 'next/server';
import { getAuthSessionFromRequest } from '@/entities/auth';
import type { User } from '@/entities/user';
import { prisma } from '@/shared/lib/db';
import type { ApiResponse } from '@/shared/types';

export async function GET(request: NextRequest) {
  try {
    const payload = await getAuthSessionFromRequest(request);

    if (!payload) {
      return NextResponse.json<ApiResponse>(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.userId as string },
      select: { id: true, email: true, nickname: true, createdAt: true },
    });

    if (!user) {
      return NextResponse.json<ApiResponse>(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json<ApiResponse<User>>({ data: user });
  } catch (error) {
    console.error('Me error:', error);
    return NextResponse.json<ApiResponse>(
      { error: 'Ошибка сервера' },
      { status: 500 }
    );
  }
}
