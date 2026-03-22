import type { Prisma } from '@prisma/client';
import { prisma } from '@/shared/lib/db';

export const updateAnalysis = async (
  id: string,
  data: Prisma.SpeechAnalysisUpdateInput
) => {
  return prisma.speechAnalysis.update({
    where: { id },
    data,
  });
};
