import { prisma } from '@/shared/lib/db';
import { REFRESH_TOKEN_EXPIRY_DAYS } from '../const';

function generateRandomHex(length: number): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function generateRefreshToken(userId: string) {
  const refreshToken = generateRandomHex(40);

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + REFRESH_TOKEN_EXPIRY_DAYS);

  return prisma.token.create({
    data: {
      refreshToken,
      userId,
      expiresAt,
    },
  });
}

export async function verifyRefreshToken(refreshToken: string) {
  const tokenRecord = await prisma.token.findUnique({
    where: { refreshToken },
    include: { user: true },
  });

  if (!tokenRecord) {
    return null;
  }

  if (tokenRecord.expiresAt < new Date()) {
    await prisma.token.delete({ where: { id: tokenRecord.id } });
    return null;
  }

  return tokenRecord;
}

export async function revokeRefreshToken(refreshToken: string) {
  try {
    await prisma.token.delete({ where: { refreshToken } });
    return true;
  } catch {
    return false;
  }
}
