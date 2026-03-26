import { NextRequest, NextResponse } from 'next/server';
import { loginSchema } from '@/features/auth';
import {
  verifyPassword,
  signToken,
  generateRefreshToken,
  setAuthCookies,
} from '@/entities/auth';
import type { User } from '@/entities/user';
import { prisma } from '@/shared/lib/db';
import type { ApiResponse } from '@/shared/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = loginSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json<ApiResponse>(
        { error: 'Invalid input' },
        { status: 400 }
      );
    }

    const { email, password, rememberMe } = result.data;

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json<ApiResponse>(
        { error: 'Неверный email или пароль' },
        { status: 401 }
      );
    }

    const isPasswordValid = await verifyPassword(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json<ApiResponse>(
        { error: 'Неверный email или пароль' },
        { status: 401 }
      );
    }

    const accessToken = await signToken({ userId: user.id });
    const refreshTokenRecord = await generateRefreshToken(user.id);

    const response = NextResponse.json<ApiResponse<User>>({
      message: 'Login successful',
      data: {
        id: user.id,
        email: user.email,
        nickname: user.nickname,
        createdAt: user.createdAt,
      },
    });

    setAuthCookies(
      response,
      accessToken,
      refreshTokenRecord.refreshToken,
      rememberMe
    );

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}
