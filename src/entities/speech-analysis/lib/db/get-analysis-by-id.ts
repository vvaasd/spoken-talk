import { prisma } from '@/shared/lib/db';

export const getAnalysisById = async (id: string) => {
  return prisma.speechAnalysis.findUnique({
    where: { id },
  });
};
