import { prisma } from '@/shared/lib/db';
import { userKpiDbSchema } from '../../model';
import type { UserStatsKpi } from '../../types';

export const getUserKpi = async (userId: string): Promise<UserStatsKpi> => {
  const kpi = await prisma.speechAnalysis.aggregate({
    where: { userId, status: 'SUCCESS' },
    _count: { id: true },
    _sum: { durationSec: true },
    _avg: { overallScore: true },
  });

  return userKpiDbSchema.parse(kpi);
};
