import { NextResponse } from 'next/server';
import { registerSchema } from '@/features/auth';
import type { User } from '@/entities/user';
import {
  hashPassword,
  signToken,
  generateRefreshToken,
  setAuthCookies,
} from '@/shared/lib/auth';
import { prisma } from '@/shared/lib/db';
import type { ApiResponse } from '@/shared/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = registerSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json<ApiResponse>(
        { error: 'Invalid input' },
        { status: 400 }
      );
    }

    const { email, password, nickname } = result.data;

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json<ApiResponse>(
        { error: 'Пользователь с таким email уже существует' },
        { status: 409 }
      );
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: { email, nickname, password: hashedPassword },
      select: { id: true, email: true, nickname: true, createdAt: true },
    });

    const accessToken = await signToken({ userId: user.id });
    const refreshTokenRecord = await generateRefreshToken(user.id);

    const response = NextResponse.json<ApiResponse<User>>(
      { message: 'Registration successful', data: user },
      { status: 201 }
    );

    setAuthCookies(response, accessToken, refreshTokenRecord.refreshToken);

    return response;
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json<ApiResponse>(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
