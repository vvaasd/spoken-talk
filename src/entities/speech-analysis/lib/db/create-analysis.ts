import type { Prisma } from '@prisma/client';
import { prisma } from '@/shared/lib/db';

export const createAnalysis = async (
  data: Prisma.SpeechAnalysisUncheckedCreateInput
) => {
  return prisma.speechAnalysis.create({
    data,
  });
};
