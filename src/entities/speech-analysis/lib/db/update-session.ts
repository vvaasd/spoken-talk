import type { Prisma } from '@prisma/client';
import { prisma } from '@/shared/lib/db';

export const updateSession = async (
  id: string,
  data: Prisma.AnalysisSessionUpdateInput
) => {
  return prisma.analysisSession.update({
    where: { id },
    data,
  });
};
