import { NextResponse } from 'next/server';
import { registerSchema } from '@/entities/auth';
import {
  hashPassword,
  signToken,
  generateRefreshToken,
  setAuthCookies,
} from '@/shared/lib/auth';
import { prisma } from '@/shared/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = registerSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: result.error.errors },
        { status: 400 }
      );
    }

    const { email, password, name } = result.data;

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      );
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: { email, name, password: hashedPassword },
      select: { id: true, email: true, name: true, createdAt: true },
    });

    const accessToken = await signToken({ userId: user.id });
    const refreshTokenRecord = await generateRefreshToken(user.id);

    const response = NextResponse.json(
      { message: 'Registration successful', user },
      { status: 201 }
    );

    setAuthCookies(response, accessToken, refreshTokenRecord.refreshToken);

    return response;
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
