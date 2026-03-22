import { prisma } from '@/shared/lib/db';

export const getSessionById = async (id: string) => {
  return prisma.analysisSession.findUnique({
    where: { id },
  });
};
