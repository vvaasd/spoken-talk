import { NextResponse } from 'next/server';
import { loginSchema } from '@/entities/auth';
import {
  verifyPassword,
  signToken,
  generateRefreshToken,
  setAuthCookies,
} from '@/shared/lib/auth';
import { prisma } from '@/shared/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = loginSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: result.error.errors },
        { status: 400 }
      );
    }

    const { email, password } = result.data;

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const isPasswordValid = await verifyPassword(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const accessToken = await signToken({ userId: user.id });
    const refreshTokenRecord = await generateRefreshToken(user.id);

    const response = NextResponse.json({
      message: 'Login successful',
      user: { id: user.id, email: user.email, name: user.name },
    });

    setAuthCookies(response, accessToken, refreshTokenRecord.refreshToken);

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
