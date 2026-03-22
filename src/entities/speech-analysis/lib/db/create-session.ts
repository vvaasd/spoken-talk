import type { Prisma } from '@prisma/client';
import { prisma } from '@/shared/lib/db';

export const createSession = async (
  data: Prisma.AnalysisSessionUncheckedCreateInput
) => {
  return prisma.analysisSession.create({
    data,
  });
};
